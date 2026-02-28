<?php

namespace App\Conversations;

use App\Models\User;
use BotMan\BotMan\Messages\Conversations\Conversation;
use BotMan\BotMan\Messages\Incoming\Answer;
use BotMan\BotMan\Messages\Outgoing\Actions\Button;
use BotMan\BotMan\Messages\Outgoing\Question;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Modules\Base\Models\Branch;
use Modules\Support\app\Mail\ComplaintNotification;
use Modules\Support\Models\Complaint;

class BranchComplaintConversation extends Conversation
{
    protected ?int $branchId = null;

    protected string $name;

    protected string $email;

    protected string $mobile;

    protected string $complaint;

    public function run(): void
    {
        $this->askBranch();
    }

    protected function askBranch(): void
    {
        $branches = Branch::all();

        if ($branches->isEmpty()) {
            $this->say(__('chat.branches.none'));
            $this->bot->startConversation(new MainMenuConversation);

            return;
        }

        $buttons = [];
        foreach ($branches as $branch) {
            $buttons[] = Button::create($branch->name)->value((string) $branch->id);
        }

        $question = Question::create(__('chat.complaint.ask_branch'))
            ->addButtons($buttons);

        $this->ask($question, function (Answer $answer) {
            if (! $answer->isInteractiveMessageReply()) {
                return $this->askBranch();
            }

            $this->branchId = (int) $answer->getValue();

            $this->askName();
        });
    }

    protected function askName(): void
    {
        $this->ask(__('chat.complaint.ask_name'), function (Answer $answer) {
            $this->name = trim($answer->getText());

            $this->askEmail();
        });
    }

    protected function askEmail(): void
    {
        $this->ask(__('chat.complaint.ask_email'), function (Answer $answer) {
            $email = trim($answer->getText());

            if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $this->say(__('chat.complaint.email_invalid'));

                return $this->askEmail();
            }

            $this->email = $email;

            $this->askMobile();
        });
    }

    protected function askMobile(): void
    {
        $this->ask(__('chat.complaint.ask_mobile'), function (Answer $answer) {
            $mobile = trim($answer->getText());

            if (! $this->isValidPhone($mobile)) {
                $this->say(__('chat.complaint.mobile_invalid'));

                return $this->askMobile();
            }

            $this->mobile = $mobile;

            $this->askComplaint();
        });
    }

    protected function askComplaint(): void
    {
        $this->ask(__('chat.complaint.ask_text'), function (Answer $answer) {
            $this->complaint = trim($answer->getText());

            $this->storeComplaint();
        });
    }

    protected function storeComplaint(): void
    {
        $complaint = Complaint::create([
            'branch_id' => $this->branchId,
            'name' => $this->name,
            'email' => $this->email ?? null,
            'mobile' => $this->mobile,
            'description' => $this->complaint,
            'ip_address' => request()->ip(),
            'status' => 'pending',
            'blocked' => false,
        ]);

        // Load the branch relationship for the email
        $complaint->load('branch');

        // Send email notification to all admins
        try {
            $admins = User::where('type', 'admin')->whereNotNull('email')->get();

            if ($admins->isEmpty()) {
                Log::warning('No admin users with email addresses found for complaint notification (BotMan)');
            } else {
                Log::info('Sending complaint notification to '.$admins->count().' admin(s) (BotMan)');
                foreach ($admins as $admin) {
                    if (! empty($admin->email)) {
                        Mail::to($admin->email)->send(new ComplaintNotification($complaint));
                        Log::info('Complaint notification sent to: '.$admin->email.' (BotMan)');
                    }
                }
            }
        } catch (\Exception $e) {
            // Log error but don't fail the request
            Log::error('Failed to send complaint notification email (BotMan): '.$e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);
        }

        $this->say(__('chat.complaint.success'));

        $this->bot->startConversation(new FollowUpConversation);
    }

    /**
     * Basic phone/mobile validation: at least 8 digits.
     */
    protected function isValidPhone(string $value): bool
    {
        $digits = preg_replace('/\D+/', '', $value);

        return strlen($digits) >= 8;
    }
}

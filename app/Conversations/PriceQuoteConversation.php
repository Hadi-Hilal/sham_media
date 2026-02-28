<?php

namespace App\Conversations;

use App\Models\User;
use BotMan\BotMan\Messages\Conversations\Conversation;
use BotMan\BotMan\Messages\Incoming\Answer;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Modules\Support\app\Mail\ContactFormNotification;
use Modules\Support\Models\ContactForm;

class PriceQuoteConversation extends Conversation
{
    protected string $name;

    protected string $email;

    protected string $phone;

    protected string $message;

    public function run(): void
    {
        $this->askName();
    }

    protected function askName(): void
    {
        $this->ask(__('chat.quote.ask_name'), function (Answer $answer) {
            $this->name = trim($answer->getText());

            $this->askEmail();
        });
    }

    protected function askEmail(): void
    {
        $this->ask(__('chat.quote.ask_email'), function (Answer $answer) {
            $email = trim($answer->getText());

            if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $this->say(__('chat.quote.email_invalid'));

                return $this->askEmail();
            }

            $this->email = $email;

            $this->askPhone();
        });
    }

    protected function askPhone(): void
    {
        $this->ask(__('chat.quote.ask_phone'), function (Answer $answer) {
            $phone = trim($answer->getText());

            if (! $this->isValidPhone($phone)) {
                $this->say(__('chat.quote.phone_invalid'));

                return $this->askPhone();
            }

            $this->phone = $phone;

            $this->askMessage();
        });
    }

    protected function askMessage(): void
    {
        $this->ask(__('chat.quote.ask_message'), function (Answer $answer) {
            $this->message = trim($answer->getText());

            $this->storeContactForm();
        });
    }

    protected function storeContactForm(): void
    {
        $subject = 'Get a Price Quote';

        $contactForm = ContactForm::create([
            'ip_address' => request()->ip(),
            'name' => $this->name,
            'email' => $this->email,
            'mobile' => $this->phone,
            'subject' => $subject,
            'message' => $this->message,
            'blocked' => false,
        ]);

        // Send email notification to all admins
        try {
            $admins = User::where('type', 'admin')->whereNotNull('email')->get();

            if ($admins->isEmpty()) {
                Log::warning('No admin users with email addresses found for contact form notification (BotMan)');
            } else {
                Log::info('Sending contact form notification to '.$admins->count().' admin(s) (BotMan)');
                foreach ($admins as $admin) {
                    if (! empty($admin->email)) {
                        Mail::to($admin->email)->send(new ContactFormNotification($contactForm));
                        Log::info('Contact form notification sent to: '.$admin->email.' (BotMan)');
                    }
                }
            }
        } catch (\Exception $e) {
            // Log error but don't fail the request
            Log::error('Failed to send contact form notification email (BotMan): '.$e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);
        }

        $this->say(__('chat.quote.success'));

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

<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ __('New Complaint Submission') }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #c53030;
            color: white;
            padding: 20px;
            border-radius: 5px 5px 0 0;
        }
        .content {
            background-color: #f7fafc;
            padding: 20px;
            border: 1px solid #e2e8f0;
        }
        .field {
            margin-bottom: 15px;
        }
        .field-label {
            font-weight: bold;
            color: #2d3748;
            margin-bottom: 5px;
        }
        .field-value {
            color: #4a5568;
            padding: 8px;
            background-color: white;
            border-radius: 4px;
            border: 1px solid #e2e8f0;
        }
        .footer {
            background-color: #edf2f7;
            padding: 15px;
            text-align: center;
            border-radius: 0 0 5px 5px;
            font-size: 12px;
            color: #718096;
        }
    </style>
</head>
<body>
    <div class="header">
        <h2>{{ __('New Complaint Submission') }}</h2>
    </div>
    <div class="content">
        <p>{{ __('A new complaint has been submitted on your website.') }}</p>
        
        <div class="field">
            <div class="field-label">{{ __('Name') }}:</div>
            <div class="field-value">{{ $complaint->name }}</div>
        </div>
        
        <div class="field">
            <div class="field-label">{{ __('Mobile') }}:</div>
            <div class="field-value">{{ $complaint->mobile }}</div>
        </div>
        
        <div class="field">
            <div class="field-label">{{ __('Branch') }}:</div>
            <div class="field-value">{{ $complaint->branch->name ?? __('N/A') }}</div>
        </div>
        
        <div class="field">
            <div class="field-label">{{ __('Description') }}:</div>
            <div class="field-value">{{ $complaint->description }}</div>
        </div>
        
        <div class="field">
            <div class="field-label">{{ __('Status') }}:</div>
            <div class="field-value">{{ ucfirst($complaint->status) }}</div>
        </div>
        
        <div class="field">
            <div class="field-label">{{ __('Submitted At') }}:</div>
            <div class="field-value">{{ $complaint->created_at->format('Y-m-d H:i:s') }}</div>
        </div>
        
        <div class="field">
            <div class="field-label">{{ __('IP Address') }}:</div>
            <div class="field-value">{{ $complaint->ip_address }}</div>
        </div>
    </div>
    <div class="footer">
        <p>{{ __('This is an automated notification from') }} {{ config('app.name') }}</p>
    </div>
</body>
</html>

<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Facture {{ $invoice->invoice_number }}</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #333;
            font-size: 14px;
        }

        .header {
            width: 100%;
            border-bottom: 2px solid #E60023;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #0B1120;
        }

        .logo span {
            color: #E60023;
        }

        .invoice-title {
            float: right;
            text-align: right;
        }

        .invoice-title h1 {
            margin: 0;
            color: #E60023;
            font-size: 28px;
        }

        .details {
            width: 100%;
            margin-bottom: 40px;
        }

        .details td {
            width: 50%;
            vertical-align: top;
        }

        .details h3 {
            font-size: 12px;
            text-transform: uppercase;
            color: #888;
            margin-bottom: 5px;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }

        .table th,
        .table td {
            border-bottom: 1px solid #ddd;
            padding: 12px;
            text-align: left;
        }

        .table th {
            background-color: #f8f9fa;
            font-size: 12px;
            text-transform: uppercase;
            color: #555;
        }

        .total-box {
            text-align: right;
            margin-top: 20px;
        }

        .total-box h2 {
            margin: 0;
            color: #E60023;
            font-size: 24px;
        }

        .footer {
            position: fixed;
            bottom: 0;
            width: 100%;
            text-align: center;
            font-size: 10px;
            color: #888;
            border-top: 1px solid #ddd;
            padding-top: 10px;
        }
    </style>
</head>

<body>

    <div class="header">
        <div class="logo" style="float: left;">
            {{ $settings['agency_name'] ?? 'Ourja Tours' }}
            <div style="font-size: 10px; color: #888; font-weight: normal; margin-top: 5px;">
                {{ $settings['agency_address'] ?? 'Avenue My Slimane Hassan, Rabat' }}<br>
                {{ $settings['agency_phone'] ?? '0661-537213' }}<br>
                {{ $settings['agency_email'] ?? 'Ourja.tours2017@gmail.com' }}
            </div>
        </div>
        <div class="invoice-title">
            <h1>FACTURE</h1>
            <p style="margin: 5px 0 0 0; font-weight: bold;">N° {{ $invoice->invoice_number }}</p>
            <p style="margin: 2px 0 0 0; color: #555;">Date : {{ \Carbon\Carbon::parse($invoice->issue_date)->format('d/m/Y') }}</p>
        </div>
        <div style="clear: both;"></div>
    </div>

    <table class="details">
        <tr>
            <td>
                <h3>Facturé à</h3>
                <p style="margin: 0; font-weight: bold; font-size: 16px;">{{ $invoice->reservation->driver_first_name }} {{ $invoice->reservation->driver_last_name }}</p>
                <p style="margin: 2px 0;">{{ $invoice->reservation->driver_email }}</p>
                <p style="margin: 2px 0;">{{ $invoice->reservation->driver_phone }}</p>
                <p style="margin: 2px 0;">Permis : {{ $invoice->reservation->driver_license }}</p>
            </td>
            <td style="text-align: right;">
                <h3>Détails du véhicule</h3>
                <p style="margin: 0; font-weight: bold;">{{ $invoice->reservation->vehicle->brand }} {{ $invoice->reservation->vehicle->model }}</p>
                <p style="margin: 2px 0;">Immatriculation : {{ $invoice->reservation->vehicle->registration_number }}</p>
                <p style="margin: 2px 0;">Période : du {{ \Carbon\Carbon::parse($invoice->reservation->start_date)->format('d/m/Y') }} au {{ \Carbon\Carbon::parse($invoice->reservation->end_date)->format('d/m/Y') }}</p>
            </td>
        </tr>
    </table>

    <table class="table">
        <thead>
            <tr>
                <th>Description</th>
                <th>Détails</th>
                <th style="text-align: right;">Montant</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Location de véhicule</td>
                <td>{{ $invoice->reservation->vehicle->brand }} {{ $invoice->reservation->vehicle->model }}</td>
                <td style="text-align: right;">{{ $invoice->reservation->total_price }} MAD</td>
            </tr>
            @if($invoice->reservation->additional_fees > 0)
            <tr>
                <td>Frais supplémentaires</td>
                <td>Retard, carburant ou dégâts constatés au retour</td>
                <td style="text-align: right;">{{ $invoice->reservation->additional_fees }} MAD</td>
            </tr>
            @endif
        </tbody>
    </table>

    <div class="total-box">
        <p style="margin: 0; font-size: 12px; color: #888;">Montant total TTC</p>
        <h2>{{ $invoice->amount_ttc }} MAD</h2>
        <p style="margin: 5px 0 0 0; font-size: 12px; font-weight: bold; color: {{ $invoice->status === 'paid' ? '#10B981' : '#E60023' }};">
            Statut : {{ $invoice->status === 'paid' ? 'PAYÉE' : 'EN ATTENTE DE PAIEMENT' }}
        </p>
    </div>

    <div class="footer">
        Merci de votre confiance. Ourja Tours - Location de voitures de qualité à Rabat.<br>
        Ce document est généré automatiquement et tient lieu de facture.
    </div>

</body>

</html>
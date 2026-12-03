<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Contrat de Location - {{ $reservation->id }}</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #333;
            font-size: 12px;
            line-height: 1.5;
        }

        .header {
            width: 100%;
            border-bottom: 2px solid #E60023;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }

        .logo {
            font-size: 22px;
            font-weight: bold;
            color: #0B1120;
            float: left;
        }

        .logo span {
            color: #E60023;
        }

        .title {
            float: right;
            text-align: right;
        }

        .title h1 {
            margin: 0;
            color: #E60023;
            font-size: 24px;
        }

        .details {
            width: 100%;
            margin-bottom: 25px;
        }

        .details td {
            width: 50%;
            vertical-align: top;
        }

        .details h3 {
            font-size: 11px;
            text-transform: uppercase;
            color: #888;
            margin-bottom: 5px;
            border-bottom: 1px solid #eee;
            padding-bottom: 3px;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        .table th,
        .table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }

        .table th {
            background-color: #f8f9fa;
            font-size: 11px;
            text-transform: uppercase;
            color: #555;
        }

        .terms {
            font-size: 10px;
            color: #666;
            margin-bottom: 30px;
            text-align: justify;
        }

        .signature-box {
            width: 100%;
            margin-top: 40px;
        }

        .signature-box td {
            width: 50%;
            text-align: center;
            vertical-align: top;
        }

        .signature-line {
            border-top: 1px solid #333;
            width: 80%;
            margin: 40px auto 5px auto;
        }

        .footer {
            position: fixed;
            bottom: 0;
            width: 100%;
            text-align: center;
            font-size: 9px;
            color: #888;
            border-top: 1px solid #ddd;
            padding-top: 5px;
        }
    </style>
</head>

<body>

    <div class="header">
        <div class="logo">
            {{ $settings['agency_name'] ?? 'Ourja Tours' }}
            <div style="font-size: 9px; color: #888; font-weight: normal; margin-top: 5px;">
                {{ $settings['agency_address'] ?? 'Rabat' }}<br>
                Tél: {{ $settings['agency_phone'] ?? '0661-537213' }}
            </div>
        </div>
        <div class="title">
            <h1>CONTRAT DE LOCATION</h1>
            <p style="margin: 5px 0 0 0; font-weight: bold;">N° RES-{{ str_pad($reservation->id, 4, '0', STR_PAD_LEFT) }}</p>
            <p style="margin: 2px 0 0 0; color: #555;">Date : {{ \Carbon\Carbon::now()->format('d/m/Y') }}</p>
        </div>
        <div style="clear: both;"></div>
    </div>

    <table class="details">
        <tr>
            <td>
                <h3>Le Locataire</h3>
                <p><strong>{{ $reservation->driver_first_name }} {{ $reservation->driver_last_name }}</strong></p>
                <p>Email : {{ $reservation->driver_email }}</p>
                <p>Tél : {{ $reservation->driver_phone }}</p>
                <p>Permis N° : {{ $reservation->driver_license }}</p>
            </td>
            <td>
                <h3>Le Véhicule</h3>
                <p><strong>{{ $reservation->vehicle->brand }} {{ $reservation->vehicle->model }}</strong></p>
                <p>Immatriculation : {{ $reservation->vehicle->registration_number }}</p>
                <p>Carburant : {{ $reservation->vehicle->fuel_type }}</p>
            </td>
        </tr>
    </table>

    <table class="table">
        <thead>
            <tr>
                <th>Date de départ</th>
                <th>Date de retour</th>
                <th>Prix / Jour</th>
                <th>Total TTC</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>{{ \Carbon\Carbon::parse($reservation->start_date)->format('d/m/Y à H:i') }}</td>
                <td>{{ \Carbon\Carbon::parse($reservation->end_date)->format('d/m/Y à H:i') }}</td>
                <td>{{ $reservation->vehicle->price_per_day }} MAD</td>
                <td><strong>{{ $reservation->total_price }} MAD</strong></td>
            </tr>
        </tbody>
    </table>

    <table class="table">
        <thead>
            <tr>
                <th>État au Départ</th>
                <th>État au Retour</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>
                    Kilométrage : {{ $reservation->start_mileage ?? '......... km' }}<br>
                    Carburant : {{ $reservation->start_fuel ?? '......... %' }}
                </td>
                <td>
                    Kilométrage : {{ $reservation->end_mileage ?? '......... km' }}<br>
                    Carburant : {{ $reservation->end_fuel ?? '......... %' }}
                </td>
            </tr>
        </tbody>
    </table>

    <div class="terms">
        <strong>Conditions générales :</strong><br>
        1. Le locataire s'engage à restituer le véhicule dans l'état où il lui a été confié.<br>
        2. Le véhicule est assuré tous risques. En cas d'accident, le locataire doit faire un constat et prévenir l'agence immédiatement.<br>
        3. Le véhicule ne doit pas être conduit par une personne non mentionnée sur ce contrat.<br>
        4. En cas de retard, des frais supplémentaires de retard seront appliqués.<br>
        5. La caution de {{ $settings['deposit_amount'] ?? '5000' }} MAD sera restituée après vérification de l'état du véhicule.
    </div>

    <table class="signature-box">
        <tr>
            <td>
                <p><strong>Signature du Locataire</strong></p>
                <p style="font-size: 9px; color: #888;">(Lu et approuvé)</p>
                <div class="signature-line"></div>
            </td>
            <td>
                <p><strong>Pour l'Agence</strong></p>
                <p style="font-size: 9px; color: #888;">(Cachet et signature)</p>
                <div class="signature-line"></div>
            </td>
        </tr>
    </table>

    <div class="footer">
        {{ $settings['agency_name'] ?? 'Ourja Tours' }} - Location de voitures de qualité à Rabat.<br>
        Ce contrat est généré automatiquement.
    </div>

</body>

</html>
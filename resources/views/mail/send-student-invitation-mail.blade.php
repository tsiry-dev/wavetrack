
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenue sur WaveTrack</title>

    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #f4f6fa;
            font-family: Arial, Helvetica, sans-serif;
            color: #27272a;
        }

        .email-wrapper {
            width: 100%;
            padding: 40px 15px;
            box-sizing: border-box;
        }

        .email-container {
            max-width: 580px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
        }

        .header {
            background: #18181b;
            padding: 30px 20px;
            text-align: center;
        }

        .logo {
            width: 160px;
            max-width: 100%;
            height: auto;
        }

        .content {
            padding: 35px 30px;
            line-height: 1.7;
        }

        h1 {
            font-size: 23px;
            color: #18181b;
            margin-top: 0;
        }

        .credentials {
            background: #f8fafc;
            border: 1px solid #e4e4e7;
            border-radius: 8px;
            padding: 20px;
            margin: 25px 0;
        }

        .credential-item {
            margin-bottom: 12px;
        }

        .credential-item:last-child {
            margin-bottom: 0;
        }

        .credential-label {
            display: block;
            font-size: 13px;
            color: #71717a;
        }

        .credential-value {
            font-weight: bold;
            color: #18181b;
            word-break: break-word;
        }

        .password {
            color: #ea580c;
            font-size: 18px;
        }

        .notice {
            background: #fff7ed;
            border-left: 4px solid #f97316;
            padding: 14px;
            margin: 20px 0;
            font-size: 14px;
        }

        .button {
            display: inline-block;
            background: #ea580c;
            color: #ffffff !important;
            text-decoration: none;
            padding: 13px 24px;
            border-radius: 7px;
            font-weight: bold;
            margin: 15px 0;
        }

        .app-section {
            margin-top: 30px;
            padding: 22px;
            background: #f8fafc;
            border: 1px solid #e4e4e7;
            border-radius: 10px;
            text-align: center;
        }

        .app-section h2 {
            font-size: 18px;
            color: #18181b;
        }

        .app-section p {
            font-size: 14px;
            color: #52525b;
        }

        .app-button {
            display: inline-block;
            background: #18181b;
            color: #ffffff !important;
            text-decoration: none;
            padding: 13px 22px;
            border-radius: 7px;
            font-weight: bold;
            margin-top: 10px;
        }

        .footer {
            background: #fafafa;
            padding: 22px;
            text-align: center;
            font-size: 12px;
            color: #71717a;
        }

        .footer a {
            color: #ea580c;
            text-decoration: none;
        }

        @media screen and (max-width: 480px) {
            .content {
                padding: 25px 20px;
            }

            h1 {
                font-size: 20px;
            }
        }
    </style>
</head>

<body>
    <div class="email-wrapper">
        <div class="email-container">

            <!-- Logo -->
            <div class="header">
                <img
                    src="{{ asset('images/wavetrack-logo.png') }}"
                    alt="WaveTrack"
                    class="logo"
                >
            </div>

            <div class="content">

                <h1>Bienvenue sur WaveTrack !</h1>

                <p>
                    Bonjour <strong>{{ $student->firstname }}</strong>,
                </p>

                <p>
                    Nous avons le plaisir de vous informer que votre
                    compte étudiant WaveTrack a été créé avec succès.
                </p>

                <p>
                    Vous pouvez dès maintenant accéder à votre espace
                    étudiant et suivre votre parcours de formation.
                </p>

                <!-- Identifiants -->
                <div class="credentials">
                    <h3>Vos identifiants de connexion</h3>

                    <div class="credential-item">
                        <span class="credential-label">
                            Adresse e-mail
                        </span>
                        <span class="credential-value">
                            {{ $student->email }}
                        </span>
                    </div>

                    <div class="credential-item">
                        <span class="credential-label">
                            Mot de passe temporaire
                        </span>
                        <span class="credential-value password">
                            wavetrack
                        </span>
                    </div>
                </div>

                <div class="notice">
                    <strong>Important :</strong>
                    Pour protéger votre compte, veuillez modifier
                    votre mot de passe dès votre première connexion.
                </div>

                <!-- Connexion web -->
                <p style="text-align: center;">
                    <a href="" class="button">
                        Accéder à mon espace étudiant
                    </a>
                </p>

                <!-- Application mobile -->
                <div class="app-section">
                    <h2>WaveTrack sur votre mobile</h2>

                    <p>
                        Retrouvez également WaveTrack sur votre
                        smartphone Android !
                    </p>

                    <p>
                        Téléchargez notre application Android au format
                        APK depuis notre site et profitez de votre
                        espace étudiant directement sur votre mobile.
                    </p>

                    <a
                        href=""
                        class="app-button"
                    >
                        Télécharger WaveTrack APK
                    </a>

                    <p style="font-size: 12px;">
                        Application disponible pour Android.
                    </p>
                </div>

                <p>
                    Si vous rencontrez des difficultés pour accéder
                    à votre compte, veuillez contacter votre formateur.
                </p>

                <p>
                    Nous vous souhaitons beaucoup de réussite
                    dans votre formation !
                </p>

                <p>
                    Cordialement,<br>
                    <strong>L'équipe WaveTrack</strong>
                </p>

            </div>

            <div class="footer">
                © {{ date('Y') }} WaveTrack. Tous droits réservés.
                <br>
                Plateforme de gestion et de suivi de formation.
                <br>
                <a href="">Visiter notre site</a>
            </div>

        </div>
    </div>
</body>
</html>

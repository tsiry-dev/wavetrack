<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Invitation WaveTrack</title>
</head>

<body style="margin: 0; padding: 0; background-color: #f4f6fb; font-family: Arial, Helvetica, sans-serif; color: #1e293b;">

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
        style="background-color: #f4f6fb; padding: 40px 15px;">

        <tr>
            <td align="center">

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                    style="max-width: 580px; background-color: #ffffff; border-radius: 16px; overflow: hidden;">

                    {{-- HEADER --}}
                    <tr>
                        <td align="center" style="padding: 32px 25px; background-color: #111827;">

                            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td style="vertical-align: middle; padding-right: 10px;">
                                        <div style="width: 38px; height: 38px; background-color: #6366f1; border-radius: 10px; text-align: center; line-height: 38px; color: #ffffff; font-size: 20px; font-weight: bold;">
                                            W
                                        </div>
                                    </td>

                                    <td style="vertical-align: middle;">
                                        <span style="font-size: 25px; font-weight: 700; color: #ffffff; letter-spacing: -0.8px;">
                                            Wave<span style="color: #818cf8;">Track</span>
                                        </span>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 14px 0 0; color: #9ca3af; font-size: 13px;">
                                Plateforme de gestion et de suivi des formations
                            </p>

                        </td>
                    </tr>

                    {{-- CONTENT --}}
                    <tr>
                        <td style="padding: 40px 35px 25px;">

                            <div style="display: inline-block; padding: 7px 13px; background-color: #eef2ff; color: #4f46e5; border-radius: 20px; font-size: 12px; font-weight: 600;">
                                INVITATION FORMATEUR
                            </div>

                            <h1 style="margin: 24px 0 15px; color: #111827; font-size: 27px; line-height: 1.3; font-weight: 700;">
                                Bienvenue sur WaveTrack !
                            </h1>

                            <p style="margin: 0 0 18px; color: #475569; font-size: 15px; line-height: 1.8;">
                                Bonjour,
                            </p>

                            <p style="margin: 0 0 18px; color: #475569; font-size: 15px; line-height: 1.8;">
                                Nous avons le plaisir de vous inviter à rejoindre
                                <strong style="color: #111827;">WaveTrack</strong>
                                en tant que formateur.
                            </p>

                            <p style="margin: 0 0 28px; color: #475569; font-size: 15px; line-height: 1.8;">
                                Pour commencer, veuillez créer votre compte en cliquant
                                sur le bouton ci-dessous.
                            </p>

                            {{-- CTA --}}
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                    <td align="center" style="padding: 5px 0 30px;">

                                        <a href="{{ $invitationUrl }}"
                                            target="_blank"
                                            style="display: inline-block; padding: 16px 32px; background-color: #4f46e5; color: #ffffff; text-decoration: none; border-radius: 9px; font-size: 15px; font-weight: 700;">
                                            Créer mon compte &nbsp; →
                                        </a>

                                    </td>
                                </tr>
                            </table>

                            {{-- EXPIRATION --}}
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                                style="background-color: #fff7ed; border: 1px solid #fed7aa; border-radius: 10px;">

                                <tr>
                                    <td style="padding: 16px 18px;">

                                        <p style="margin: 0 0 6px; color: #c2410c; font-size: 14px; font-weight: 700;">
                                            ⏱ Invitation temporaire
                                        </p>

                                        <p style="margin: 0; color: #9a3412; font-size: 13px; line-height: 1.7;">
                                            Ce lien est valable pendant
                                            <strong>30 minutes</strong>
                                            à compter de son envoi. Passé ce délai,
                                            vous devrez demander une nouvelle invitation.
                                        </p>

                                    </td>
                                </tr>
                            </table>

                            {{-- FALLBACK LINK --}}
                            <p style="margin: 28px 0 8px; color: #64748b; font-size: 13px; line-height: 1.7;">
                                Si le bouton ne fonctionne pas, copiez et collez
                                le lien suivant dans votre navigateur :
                            </p>

                            <p style="margin: 0; font-size: 12px; line-height: 1.7; word-break: break-all;">
                                <a href="{{ $invitationUrl }}" style="color: #4f46e5; text-decoration: underline;">
                                    {{ $invitationUrl }}
                                </a>
                            </p>

                            <p style="margin: 28px 0 0; color: #64748b; font-size: 13px; line-height: 1.7;">
                                Si vous n'êtes pas à l'origine de cette invitation,
                                vous pouvez simplement ignorer cet e-mail.
                            </p>

                        </td>
                    </tr>

                    {{-- FOOTER --}}
                    <tr>
                        <td style="padding: 25px 30px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; text-align: center;">

                            <p style="margin: 0 0 8px; color: #334155; font-size: 14px; font-weight: 700;">
                                WaveTrack
                            </p>

                            <p style="margin: 0 0 12px; color: #94a3b8; font-size: 12px; line-height: 1.7;">
                                Gérez vos formations. Suivez vos progrès.
                                Construisez votre réussite.
                            </p>

                            <p style="margin: 0; color: #94a3b8; font-size: 11px;">
                                © {{ date('Y') }} WaveTrack. Tous droits réservés.
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
</html>
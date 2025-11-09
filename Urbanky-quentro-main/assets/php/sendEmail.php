<?php
  require 'PHPMailer-master/src/PHPMailer.php';
  require 'PHPMailer-master/src/SMTP.php';
  require 'PHPMailer-master/src/Exception.php';

  use PHPMailer\PHPMailer\PHPMailer;
  use PHPMailer\PHPMailer\SMTP;
  use PHPMailer\PHPMailer\Exception;

  date_default_timezone_set('America/Sao_Paulo');
  header('Content-Type: application/json');

  $user = 'noreply@urbanky.com.br';
  $sac = 'sac@urbanky.com.br';

  $data = [];
  $countSend = 2;
  $name = $_POST['name'];
  $socialName = $_POST['socialName'];
  $cpf = $_POST['cpf'];
  $email = $_POST['email'];
  $phone = $_POST['phone'];
  $problem = $_POST['problem'];
  $messager = $_POST['messager'];
  $date = date('d/m/y - H:i:s');
  $protocol = base64_encode(preg_replace('/[^0-9]/', '',$cpf.$date));
  $mail = new PHPMailer();

  if ($socialName === '') {
    $str = explode(' ', $name);
    $socialName = $str[0];
  }

  $body = '<!DOCTYPE html>
  <html lang="pt" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
    <head>
      <meta charset="UTF-8">
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <meta name="x-apple-disable-message-reformatting">
    
      <!-- FONTS IMPORTS -->
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto+Mono|Roboto+Slab|Roboto:300,400,500,700" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />

      <!-- FONTAWESOME IMPORTS -->
      <link rel="stylesheet" href="https://urbanky.com.br/assets/css/flaticon.css" type="text/css">
  
      // <!-- <script src="https://kit.fontawesome.com/756b61cd48.js" crossorigin="anonymous"></script> -->
      
      <title></title>
      <!--[if mso]>
      <noscript>
        <xml>
          <o:OfficeDocumentSettings>
            <o:PixelsPerInch>96</o:PixelsPerInch>
          </o:OfficeDocumentSettings>
        </xml>
      </noscript>
      <![endif]-->
      <style>
        table, td, div, h1, p, .follow {font-family: "Roboto", sans-serif;}
        a {position: relative;}
  
        .ico:hover {
          z-index: 1;
          text-shadow: 0 0 5px #F5F5F5;
          background-color: #0FF !important;
          box-shadow: 0 0 5px #0FF,
                      0 0 10px #0FF,
                      0 0 15px #0FF,
                      0 0 20px #0FF,
                      0 0 25px #0FF;
        }
  
        @media screen and (min-width: 720px) {
          .ico {
            width:20% !important;
            height: 40px !important;
            padding: 8px 0 !important;
            display: table-cell !important;
          }
        }
      </style>
    </head>
    <body style="margin:0;padding:0;height:auto;">
      <table role="presentation" style="width:100%;height:100vh;border-collapse:collapse;border:0;border-spacing:0;background:#131313;">
        <tr>
          <td align="center" style="padding:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;height:100%;">
            <table role="presentation" style="width:100%;height:100%;border-spacing:0;text-align:center;">
              <tr>
                <td align="center" style="padding:40px 0 30px 0;background:center no-repeat url(https://urbanky.com.br/novo-site/assets/img/banners/banner01f.webp);background-size:cover;">
                  <h1 style="font-size: min(70px, 13vw);color:#0FF;font-weight:700;">Olá '.$socialName.'</h1>
                </td>
              </tr>
  
              <tr>
                <td style="padding:36px 30px 42px 30px;">
                  <table role="presentation" style="width:100%;border-collapse:collapse;border:0;border-spacing:0;">
                    <tr>
                      <td align="center" style="padding:36px 0;">
                        <p style="font-size:min(20px, 5vw);color:#F5F5F5;">Recebemos o seu e-mail referente a/ao '.$problem.'.</p>
                        <p style="font-size:min(20px, 5vw);color:#F5F5F5;">Em breve um de nossos colaboradores entrará em contato.</p>
                        <p style="font-size:min(20px, 5vw);color:#F5F5F5;">Segue o protocolo de atendimento:</p>
                        <p style="font-size:min(24px, 5vw);color:#0FF;">'.$protocol.'</p>
                        <p style="font-size:min(32px, 7vw);color:#0FF;margin:56px 0;">Agradecemos o seu contato!!!</p>
                        <p style="font-size:14px;color:#F5F5F5;">'.$date.'</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
  
              <tr>
                <td style="padding:0; height:56px;">
                  <table style="width: 100%;border-spacing:0;background-color:#0FF;">
                    <tr>
                      <td class="ico" style="width:100%;height:24px;padding:16px 0;display:inline-block;position:relative;transition:.75s all;background-color:#000B;vertical-align:middle;">
                        <a href="https://www.tiktok.com/@urbanky" target="_blank" style="height:24px;font-size:20px;font-weight:700;text-align:center;text-decoration:none;text-transform:uppercase;color:#F5F5F5;">tiktok</a>
                      </td>
                      
                      <td class="ico" style="width:100%;height:24px;padding:16px 0;display:inline-block;position:relative;transition:.75s all;background-color:#0009;vertical-align:middle;">
                        <a href="https://www.instagram.com/urbanky.com.vc" target="_blank" style="height:24px;font-size:20px;font-weight:700;text-align:center;text-decoration:none;text-transform:uppercase;color:#F5F5F5;">instagram</a>
                      </td>
                      
                      <td class="ico" style="width:100%;height:24px;padding:16px 0;display:inline-block;position:relative;transition:.75s all;background-color:#0007;vertical-align:middle;">
                        <a href="https://www.facebook.com/urbanky.br" target="_blank" style="height:24px;font-size:20px;font-weight:700;text-align:center;text-decoration:none;text-transform:uppercase;color:#F5F5F5;">facebook</a>
                      </td>
                      
                      <td class="ico" style="width:100%;height:24px;padding:16px 0;display:inline-block;position:relative;transition:.75s all;background-color:#0005;vertical-align:middle;">
                        <a href="https://twitter.com/urbanky_com_vc" target="_blank" style="height:24px;font-size:20px;font-weight:700;text-align:center;text-decoration:none;text-transform:uppercase;color:#F5F5F5;">twitter</a>
                      </td>
                      
                      <td class="ico" style="width:100%;height:24px;padding:16px 0;display:inline-block;position:relative;transition:.75s all;background-color:#0003;vertical-align:middle;">
                        <a href="https://www.linkedin.com/company/urbanky-com-vc" target="_blank" style="height:24px;font-size:20px;font-weight:700;text-align:center;text-decoration:none;text-transform:uppercase;color:#F5F5F5;">linkedin</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>';

  $bodySac = '<!DOCTYPE html>
  <html lang="pt" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
    <head>
      <meta charset="UTF-8">
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <meta name="x-apple-disable-message-reformatting">
    
      <!-- FONTS IMPORTS -->
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto+Mono|Roboto+Slab|Roboto:300,400,500,700" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />

      <!-- FONTAWESOME IMPORTS -->
      <link rel="stylesheet" href="https://urbanky.com.br/assets/css/flaticon.css" type="text/css">
  
      // <!-- <script src="https://kit.fontawesome.com/756b61cd48.js" crossorigin="anonymous"></script> -->
      
      <title></title>
      <!--[if mso]>
      <noscript>
        <xml>
          <o:OfficeDocumentSettings>
            <o:PixelsPerInch>96</o:PixelsPerInch>
          </o:OfficeDocumentSettings>
        </xml>
      </noscript>
      <![endif]-->
      <style>
        table, td, div, h1, p, .follow {font-family: "Roboto", sans-serif;}
  
        .ico:hover {
          z-index: 1;
          text-shadow: 0 0 5px #F5F5F5;
          background-color: #0FF !important;
          box-shadow: 0 0 5px #0FF,
                      0 0 10px #0FF,
                      0 0 15px #0FF,
                      0 0 20px #0FF,
                      0 0 25px #0FF;
        }
  
        @media screen and (min-width: 720px) {
          .ico {width:20% !important;}
        }
      </style>
    </head>
    <body style="margin:0;padding:0;height:auto;">
      <table role="presentation" style="width:100%;height:100vh;border-collapse:collapse;border:0;border-spacing:0;background:#131313;">
        <tr>
          <td align="center" style="padding:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;height:100%;">
            <table role="presentation" style="width:100%;height:100%;border-spacing:0;text-align:center;">
              <tr>
                <td align="center" style="padding:40px 0 30px 0;background:center no-repeat url(https://urbanky.com.br/novo-site/assets/img/banners/banner01f.webp);background-size:cover;">
                  <h1 style="font-size: min(70px, 13vw);color:#0FF;font-weight:700;">'.$problem.'</h1>
                </td>
              </tr>
  
              <tr>
                <td style="padding:36px 30px 42px 30px;">
                  <table role="presentation" style="margin:0 auto;width:min(600px, 100%);border-collapse:collapse;border:0;border-spacing:0;text-align:left;">
                  <tr>
                    <td style="padding-bottom:16px;">
                      <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                        <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Protocolo de atendimento</p>
                        <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$protocol.'</p>
                      </div>
                    </td>
                  </tr>
                  
                    <tr>
                      <td style="padding-bottom:16px;">
                        <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                          <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Nome Completo</p>
                          <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$name.'</p>
                        </div>
                      </td>
                    </tr>
                    
                    <tr>
                      <td style="padding-bottom:16px;">
                        <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                          <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Nome Social</p>
                          <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$socialName.'</p>
                        </div>
                      </td>
                    
                    <tr>
                      <td style="padding-bottom:16px;">
                        <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                          <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">CPF</p>
                          <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$cpf.'</p>
                        </div>
                      </td>
                    </tr>
                    
                    <tr>
                      <td style="padding-bottom:16px;">
                        <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                          <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">E-mail</p>
                          <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$email.'</p>
                        </div>
                      </td>
                    </tr>
                    
                    <tr>
                      <td style="padding-bottom:16px;">
                        <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                          <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Celular</p>
                          <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$phone.'</p>
                        </div>
                      </td>
                    </tr>
                    
                    <tr>
                      <td style="padding-bottom:16px;">
                        <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                          <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Mensagem</p>
                          <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$messager.'</p>
                        </div>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>';
  
  try {
    $mail->SMTPDebug = SMTP::DEBUG_SERVER;
    $mail->isSMTP();
    $mail->Host = 'smtp.hostinger.com';
    $mail->SMTPAuth = true;
    $mail->Username = $user;
    $mail->Password = 'Ur#2023ky@';
    $mail->SMTPSecure = 'ssl';
    $mail->Port = 587;
    $mail->isHTML(true);
    $mail->CharSet = "UTF-8";
    $mail->setFrom($user, 'Contato Urbanky SAC');
    $mail->Subject = "$problem - $protocol";
  
    if (count($_FILES) > 0) {
      for($i = 0; $i < count($_FILES); $i++) {
        $file = $_FILES["file$i"];
        unlink("uploads/$cpf".$file['name']);
        $mail->addAttachment($file['tmp_name'], $file['name']);
      }
    }

    for ($i = 0; $i < $countSend; $i++) {
      if ($i < 1) {
        $mail->addAddress($sac);
        $mail->Body = $bodySac;
        $mail->send();
        
      } else {
        $mail->addAddress($email, $socialName);
        $mail->Body = $body;
        $mail->send();
      }
    }

    $data['status'] = true;
    $data['messager'] = 'Enviado com sucesso';
    
  } catch (Exception $e) {
    $data['status'] = true;
    $data['messager'] = $mail->ErrorInfo;
  }
  
  echo json_encode($data, JSON_PRETTY_PRINT);
?>
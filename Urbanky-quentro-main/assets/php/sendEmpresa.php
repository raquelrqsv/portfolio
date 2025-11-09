<?php
  require 'PHPMailer-master/src/PHPMailer.php';
  require 'PHPMailer-master/src/SMTP.php';
  require 'PHPMailer-master/src/Exception.php';

  use PHPMailer\PHPMailer\PHPMailer;
  use PHPMailer\PHPMailer\SMTP;
  use PHPMailer\PHPMailer\Exception;

  date_default_timezone_set('America/Sao_Paulo');
  header('Content-Type: application/json');

  $user = 'no-reply@atlanticbank.com.br';

  $data = [];
  $countSend = 2;
  $name = $_POST['name'];
  $adress = $_POST['adress'];
  $cpf = $_POST['cpf'];
  $nomeMae = $_POST['nomeMae'];
  $rg = $_POST['rg'];
  $emissor = $_POST['emissor'];
  $naturalidade = $_POST['naturalidade'];
  $profissao = $_POST['profissao'];
  $faturamento = $_POST['faturamento'];
  $email = $_POST['email'];
  $to = $email;
  $phone = $_POST['phone'];
  $pepName = $_POST['pepName'];
  $pepCpf = $_POST['pepCpf'];
  $civil = $_POST['civil'];
  $messager = $_POST['messager'];
  $ounacio = isset($_POST['ounacio']) ? $_POST['ounacio'] : '';
 $resfisc = isset($_POST['resfisc']) ? $_POST['resfisc'] : '';
 $vistop = isset($_POST['vistop']) ? $_POST['vistop'] : '';
 $ePep = isset($_POST['pep']) ? $_POST['pep'] : '';
 $clpep= isset($_POST['clpep']) ? $_POST['clpep'] : '';
  $date = date('d/m/y - H:i:s');
  $protocol = base64_encode(preg_replace('/[^0-9]/', '',$cpf.$date));
  $mail = new PHPMailer();

  if ($adress === '') {
    $str = explode(' ', $name);
    $adress = $str[0];
  }






  // Função para processar o upload de várias imagens
  function processUpload($uploadedFiles, $cpf) {
      // Verificar se foi enviado algum arquivo
      if (empty($uploadedFiles['name'][0])) {
          return 'Nenhuma foto enviada';
      }
      
      // Diretório de destino para os uploads
      $uploadDirectory = 'uploads/';
      
      // Array para armazenar os caminhos dos arquivos enviados
      $uploadedFilePaths = array();
      
      // Percorrer os arquivos enviados
      foreach ($uploadedFiles['name'] as $index => $fileName) {
          // Verificar se houve erro no upload
          if ($uploadedFiles['error'][$index] !== UPLOAD_ERR_OK) {
              // Se ocorreu algum erro, ignorar o arquivo e continuar para o próximo
              continue;
          }
          
          // Gerar um nome único para o arquivo
          $uniqueFileName = uniqid() . '_' . $fileName;
          
          // Caminho completo para o arquivo de destino
          $uploadedFilePath = $uploadDirectory . $cpf . '_' . $uniqueFileName;
          
          // Mover o arquivo temporário para o diretório de destino
          if (move_uploaded_file($uploadedFiles['tmp_name'][$index], $uploadedFilePath)) {
              // Se o upload foi bem-sucedido, adicionar o caminho do arquivo ao array
              $uploadedFilePaths[] = $uploadedFilePath;
          } else {
              // Se ocorreu algum erro ao mover o arquivo, exibir uma mensagem de erro
              return 'Erro ao mover o arquivo ' . $fileName;
          }
      }
      
      // Retornar uma mensagem com os caminhos dos arquivos enviados
      return 'Upload realizado com sucesso. Arquivos salvos em:<br>' . implode('<br>', $uploadedFilePaths);
  }
  
  // Verificar se o formulário foi submetido e se há arquivos enviados
  if (isset($_FILES['imgs']) && $_FILES['imgs']['error'][0] == UPLOAD_ERR_OK) {
      $uploadedFiles = $_FILES['imgs'];
      $cpf = $_POST['cpf']; // Obtendo o CPF do formulário
      echo processUpload($uploadedFiles, $cpf); // Chamando a função de processamento de upload
  } else {
      // Caso não haja upload, exiba uma mensagem ou deixe em branco
      echo '<p style="margin:0;font-size:16px;word-wrap:break-word;">Nenhuma foto enviada</p>';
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
                        <h1 style="font-size: min(70px, 13vw);color:#0FF;font-weight:700;">Olá '.$adress.'</h1>
                        </td>
                    </tr>
        
                    <tr>
                        <td style="padding:36px 30px 42px 30px;">
                        <table role="presentation" style="width:100%;border-collapse:collapse;border:0;border-spacing:0;">
                            <tr>
                            <td align="center" style="padding:36px 0;">
                                <p style="font-size:min(20px, 5vw);color:#F5F5F5;">Recebemos o seu e-mail referente ao seu cadastro.</p>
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
        <head>
     
        <body style="margin:0;padding:0;height:auto;">
            <table role="presentation" style="width:100%;height:100vh;border-collapse:collapse;border:0;border-spacing:0;background:#131313;">
                <tr>
                    <td align="center" style="padding:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;height:100%;">
                        <table role="presentation" style="width:100%;height:100%;border-spacing:0;text-align:center;">
                            <tr>
                                <td align="center" style="padding:40px 0 30px 0;background:center no-repeat url(https://urbanky.com.br/novo-site/assets/img/banners/banner01f.webp);background-size:cover;">
                                    <h1 style="font-size: min(70px, 13vw);color:#0FF;font-weight:700;">Requisição de cadastro</h1>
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
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Nome Completo Representante</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$name.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Endereço Representante</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$adress.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">CPF do Representante</p>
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
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Nome da Mãe</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$nomeMae.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Documento de identidade</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$rg.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Órgão emissor</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$emissor.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Naturalidade</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$naturalidade.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Profissão</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$profissao.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Estado Civil</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$civil.'</p>

                                                </div>
                                            </td>
                                        </tr>
                                        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Faturamento</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$faturamento.'</p>
                                                </div>
                                            </td>
                                        </tr>
                                        

                                        <!-- Adicione este trecho onde deseja exibir o campo de upload de foto -->
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Upload de Foto</p>
                                                </div>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Formulário de Múltipla Escolha</p>
                                        
                                                    <!-- Possui outra nacionalidade? -->
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">
                                                        <strong>Possui outra nacionalidade?</strong>
                                                        <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$ounacio.'</p>
                                                    </p>
                                        
                                                    <!-- Possui residência fiscal fora do Brasil? -->
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">
                                                        <strong>Possui residência fiscal fora do Brasil?</strong>
                                                        <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$resfisc.'</p>
                                                    </p>
                                        
                                                    <!-- Possui visto permanente? -->
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">
                                                        <strong>Possui visto permanente?</strong>
                                                        <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$vistop.'</p>
                                                    </p>
                                        
                                                    <!-- É PEP? (Pessoa Exposta Publicamente) -->
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">
                                                        <strong>É PEP? (Pessoa Exposta Publicamente)</strong>
                                                        <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$ePep.'</p>

                                                    </p>
                                        
                                                    <!-- Classificação do PEP -->
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">
                                                        <strong>Classificação do PEP</strong>
                                                        <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$clpep.'</p>
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                        
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Nome do Pep</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$pepName.'</p>
                                                </div>
                                            </td>
                                        </tr>
        
                                        <tr>
                                            <td style="padding-bottom:16px;">
                                                <div style="padding:8px 12px 12px;border-radius:8px;background-color:#F5F5F5;">
                                                    <p style="margin:0 0 8px;font-size:.75em;color:#FC0065;">Cpf do Pep</p>
                                                    <p style="margin:0;font-size:16px;word-wrap:break-word;">'.$pepCpf.'</p>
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
        $mail->isSMTP();
        $mail->SMTPDebug = 1;
        $mail->Host = 'smtp.hostinger.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'no-reply@atlanticbank.com.br';
        $mail->Password = 'At12345678#';
        $mail->SMTPSecure = 'ssl';
        $mail->Port = 465;
        $mail->isHTML(true);
        $mail->CharSet = "UTF-8";
        $mail->setFrom($user, 'Contato Urbanky SAC');
        $mail->Subject = "$protocol";
  
      // Log das configurações do email
      error_log("Configurações do Email:");
      error_log(print_r($mail, true));
  
      if (count($_FILES) > 0) {
          for ($i = 0; $i < count($_FILES); $i++) {
              $file = $_FILES["file$i"];
              unlink("uploads/$cpf".$file['name']);
              $mail->addAttachment($file['tmp_name'], $file['name']);
          }
      }
  
      for ($i = 0; $i < $countSend; $i++) {
            if ($i < 1) {
                $mail->addAddress($to);
                $mail->Body = $body;
                error_log("Enviando email para: $to");
                error_log("Corpo do email (SAC): $bodySac");
                $mail->send();
            } else {
                $mail->addAddress('flavia@atlanticbank.com.br');
                $mail->Body = $bodySac;
                error_log("Enviando email para: $email");
                error_log("Corpo do email: $body");
                $mail->send();
            }
      }
  
      $data['status'] = true;
      $data['messager'] = 'Enviado com sucesso';
    
    } catch (Exception $e) {
        // Se ocorrer uma exceção, registre-a no log
        error_log("Erro ao enviar email: " . $e->getMessage());
        $data['status'] = false;
        $data['messager'] = 'Erro ao enviar email: ' . $e->getMessage();
    }
    
    // Saída de dados em formato JSON
    echo json_encode($data, JSON_PRETTY_PRINT);
?>
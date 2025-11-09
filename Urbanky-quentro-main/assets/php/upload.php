<?php
  ini_set('upload_max_filesize', '2M');
  header('Content-Type: application/json');
  $cpf = $_POST['cpf'];
  $file = $_FILES['file'];

  $ret = [];

  if (move_uploaded_file($file['tmp_name'], "uploads/$cpf" . $file['name'])) {
    $ret["status"] = "success";
    $ret["path"] = "assets/php/uploads/$cpf" . $file['name'];
    $ret["name"] = $file['name'];
  } else {
    $ret["status"] = "error";
    $ret["name"] = $file['name'];
  }

  echo json_encode($ret, JSON_PRETTY_PRINT);
?>
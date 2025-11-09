<?php
  include '../../utilities.php';
  
  $url = $_BASE_URL.'/shopping-cart/delete/by-eventID';
  $curl = curl_init($url);

  curl_setopt_array($curl, array(
    CURLOPT_SSL_VERIFYPEER => false,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => '',
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 0,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => 'DELETE',
    CURLOPT_POSTFIELDS =>$_GET['postfields'],
    CURLOPT_HTTPHEADER => array(
      'Content-Type: application/json',
      'Authorization: Bearer '.$_GET['access_token']
    ),
  ));

  $response = curl_exec($curl);

  curl_close($curl);
  echo json_encode($response, JSON_PRETTY_PRINT);
?>
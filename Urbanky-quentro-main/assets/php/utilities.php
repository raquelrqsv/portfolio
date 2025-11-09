<?php
  $_BASE_URL = 'https://api.urbanky.com.br/V5';
  $_PAYMENT_URL = 'https://payments.urbanky.com.br/v5';

  function getFields($arr) {
    $fields = '{';
    $index = 0;
    
    foreach ($arr as $field => $value) {
      if ($field != 'client_token' && $field != 'access_token') {
        $fields = $fields .'"'.$field.'": "'.$value.'"';
  
        if ($index < count($arr) - 1) {
          $fields = $fields .', ';
          $index++;
        }
      }
    }

    $fields = $fields . '}';
    return $fields;
  }
?>
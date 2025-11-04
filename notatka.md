# Notatnik

Wyświetlanie danych:
* `echo ''`
* `print_r()`

## Typy dannych : 

* `Number`
* `String`
* `Binary` 
* `Date`

## Połonczenie z bazą danych

    $mySQLconnect = new mysqli("localhost", "root", "", "crud1");

* w ten spośób podłączamy baze danych


## Sprawdzenie poprawności połączenia z bazą danych

Jeżeli połąćzenie mysqli zwróći błąd to znaczy że nie udało się połączyć z bazą danych:

    if ($mySQLconnect->connect_error) {
        echo "Wystąpił błąd i nie udało się połączyć z bazą danych: ". $mySQLconnect->connect_error;
    } else {
        echo "Połączono z bazą danych! </br>";
    }

Gdy uda nam się połąćżyć z nażą bazą danych to resztę kodu możemy pisać w else.

## Wysłanie zapytania do bazy danych 

    $sql = 'SELECT * FROM users';
    $result = $mySQLconnect->query($sql);

Prosimy żeby wszyskto pobrało z tablicy user i potem nam wszyskto wyświetlilo

## Pętle po wynikach zapytania SQL
    php $tablica = $wynik_zapytania -> fetch_row()
    php $tab_assoc = mysqli_fetch_assoc($wynik_zapytania);
    
## Wyzyskanie wyniku 
Żeby wyzyskać wynik wynik możemy użyć:
    
    result();



# Stal de Hooiberg — Android-app

Dit is een compleet Android Studio-project. Het spel zit helemaal in de app (`app/src/main/assets/www`), dus het werkt ook zonder internet. Je voortgang wordt op de telefoon bewaard.

## Manier 1: met Android Studio (op je computer)

1. Installeer Android Studio (gratis): https://developer.android.com/studio
2. Pak deze zip uit en kies in Android Studio **Open** en dan de map `StalDeHooiberg`.
3. Wacht tot Android Studio klaar is met laden (de eerste keer downloadt hij een paar onderdelen).
4. Kies in het menu **Build > Build App Bundle(s) / APK(s) > Build APK(s)**.
5. Klik op **locate** in de melding rechtsonder: daar staat `app-debug.apk`.
6. Zet dat bestand op je telefoon (bijvoorbeeld via een kabel, Google Drive of e-mail) en tik erop om te installeren. Android vraagt of je apps uit deze bron wilt toestaan: zeg ja.

Je kunt ook je telefoon met een USB-kabel aansluiten (met USB-foutopsporing aan) en op de groene ▶-knop drukken: dan zet Android Studio de app er meteen op.

## Manier 2: automatisch via GitHub (zonder Android Studio)

1. Maak een (gratis) account op github.com en een nieuwe repository.
2. Upload de inhoud van deze map naar die repository.
3. Ga naar het tabblad **Actions**: de workflow "Bouw APK" start vanzelf.
4. Als hij klaar is (groen vinkje), klik je erop en download je onderaan **StalDeHooiberg-apk**.
5. Pak die zip uit en installeer `app-debug.apk` op je telefoon zoals hierboven.

## Het spel bijwerken

Vervang de bestanden in `app/src/main/assets/www` door de nieuwste versie en bouw opnieuw.

## In de Play Store zetten

Daarvoor heb je een ontwikkelaarsaccount bij Google nodig (eenmalig 25 dollar) en een eigen ondertekeningssleutel: **Build > Generate Signed App Bundle / APK**.

# TP 17 : Comparer JSON, XML et Protobuf avec Node.js

Ouvrez le lab 245. Lancez `npm ci`, `npm test` puis `npm start -- 100 1000` avec 100 employés et 1 000 répétitions par mesure. Avec les valeurs par défaut, l’échantillon comporte trois employés.

Le programme sauvegarde `data.json`, `data.xml` et le message binaire `data.proto` dans `out/`. `employee.proto` décrit le schéma. Le tableau compare la taille UTF-8 ou binaire et la durée moyenne d’encodage et de décodage, en excluant la lecture du schéma et les écritures disque.

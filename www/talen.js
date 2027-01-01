// Vertalingen naast het Engels (dat staat in taal.js). Elke regel: Nederlands|Duits|Frans|Spaans|Italiaans|Portugees (Brazilië).
// {0} en {1} worden ingevuld. test/talen.js controleert of alles er is en of de invulplekken kloppen.
const TALEN=(()=>{const T=`
Speelveld: een stad van bovenaf|Spielfeld: eine Stadt von oben|Terrain de jeu : une ville vue du ciel|Campo de juego: una ciudad vista desde arriba|Campo di gioco: una città vista dall'alto|Campo de jogo: uma cidade vista de cima
Globble wordt geladen…|Globble wird geladen…|Chargement de Globble…|Cargando Globble…|Caricamento di Globble…|Carregando Globble…
Geluid|Ton|Son|Sonido|Audio|Som
Pauze|Pause|Pause|Pausa|Pausa|Pausa
Winkel|Shop|Boutique|Tienda|Negozio|Loja
Testmodus: alle landen en levels open|Testmodus: alle Länder und Level offen|Mode test : tous les pays et niveaux ouverts|Modo de prueba: todos los países y niveles abiertos|Modalità test: tutti i paesi e i livelli aperti|Modo de teste: todos os países e níveis abertos
Taal|Sprache|Langue|Idioma|Lingua|Idioma
Spelen|Spielen|Jouer|Jugar|Gioca|Jogar
Terug naar de kaart|Zurück zur Karte|Retour à la carte|Volver al mapa|Torna alla mappa|Voltar ao mapa
De klok staat stil.|Die Uhr steht still.|Le chrono est arrêté.|El reloj está parado.|Il tempo è fermo.|O relógio está parado.
Verder spelen|Weiterspielen|Continuer|Seguir jugando|Continua|Continuar
Opnieuw|Neustart|Recommencer|Repetir|Ricomincia|Reiniciar
Kaart|Karte|Carte|Mapa|Mappa|Mapa
Volgende level|Nächstes Level|Niveau suivant|Siguiente nivel|Livello successivo|Próximo nível
Tijd op!|Zeit abgelaufen!|Temps écoulé !|¡Se acabó el tiempo!|Tempo scaduto!|O tempo acabou!
Nog 20 seconden doorspelen?|Noch 20 Sekunden weiterspielen?|Jouer 20 secondes de plus ?|¿Jugar 20 segundos más?|Giocare altri 20 secondi?|Jogar mais 20 segundos?
Opnieuw proberen|Nochmal versuchen|Réessayer|Intentar de nuevo|Riprova|Tentar de novo
Je hebt|Du hast|Tu as|Tienes|Hai|Você tem
munten|Münzen|pièces|monedas|monete|moedas
Meer munten nodig?|Mehr Münzen nötig?|Besoin de plus de pièces ?|¿Necesitas más monedas?|Ti servono altre monete?|Precisa de mais moedas?
Klaar|Fertig|Terminé|Listo|Fatto|Pronto
Privacykeuze voor reclame|Datenschutz bei Werbung|Confidentialité des publicités|Privacidad de los anuncios|Privacy degli annunci|Privacidade dos anúncios
Privacybeleid|Datenschutz|Confidentialité|Privacidad|Privacy|Privacidade
Licenties|Lizenzen|Licences|Licencias|Licenze|Licenças
Hulp|Hilfe|Aide|Ayuda|Aiuto|Ajuda
Sleep met je duim om het gat te bewegen.|Ziehe mit dem Daumen, um das Loch zu bewegen.|Fais glisser ton pouce pour déplacer le trou.|Arrastra el pulgar para mover el agujero.|Trascina il pollice per muovere il buco.|Arraste o polegar para mover o buraco.
Even geduld…|Einen Moment…|Un instant…|Un momento…|Un momento…|Um momento…
Startpakket|Starterpaket|Pack de départ|Pack inicial|Pacchetto iniziale|Pacote inicial
{0}, 3 van elke power-up en de skin Diamant. Eén keer te koop.|{0}, 3 von jedem Power-up und der Skin Diamant. Nur einmal erhältlich.|{0}, 3 bonus de chaque et le skin Diamant. Achat unique.|{0}, 3 de cada potenciador y el aspecto Diamante. Compra única.|{0}, 3 di ogni potenziamento e la skin Diamante. Acquisto unico.|{0}, 3 de cada poder e a skin Diamante. Compra única.
Startpakket ontvangen. Veel plezier!|Starterpaket erhalten. Viel Spaß!|Pack de départ reçu. Amuse-toi bien !|Pack inicial recibido. ¡Que lo disfrutes!|Pacchetto iniziale ricevuto. Buon divertimento!|Pacote inicial recebido. Divirta-se!
Diamant|Diamant|Diamant|Diamante|Diamante|Diamante
Bekijk het startpakket|Starterpaket ansehen|Voir le pack de départ|Ver el pack inicial|Vedi il pacchetto iniziale|Ver o pacote inicial
Je aankopen zijn hersteld.|Deine Käufe wurden wiederhergestellt.|Tes achats ont été restaurés.|Tus compras se han restaurado.|I tuoi acquisti sono stati ripristinati.|Suas compras foram restauradas.
Power-ups|Power-ups|Bonus|Poderes|Poteri|Poderes
Instellingen|Einstellungen|Réglages|Ajustes|Impostazioni|Ajustes
Geluid testen|Ton testen|Tester le son|Probar el sonido|Prova l'audio|Testar o som
Je hoort nu een deuntje. Volume {0}%, via {1}.|Du hörst jetzt eine Melodie. Lautstärke {0} %, über {1}.|Tu devrais entendre une mélodie. Volume {0} %, via {1}.|Ahora oyes una melodía. Volumen {0} %, por {1}.|Ora senti una melodia. Volume {0}%, da {1}.|Você deve ouvir uma melodia. Volume {0}%, em {1}.
Je hoort nu een deuntje.|Du hörst jetzt eine Melodie.|Tu devrais entendre une mélodie.|Ahora oyes una melodía.|Ora senti una melodia.|Você deve ouvir uma melodia.
Het volume staat op nul. Zet het hoger met de knoppen opzij.|Die Lautstärke ist auf null. Stelle sie mit den Seitentasten lauter.|Le volume est à zéro. Augmente-le avec les boutons latéraux.|El volumen está a cero. Súbelo con los botones laterales.|Il volume è a zero. Alzalo con i tasti laterali.|O volume está no zero. Aumente com os botões laterais.
Geluid start niet ({0}). Sluit de app af en open hem opnieuw.|Der Ton startet nicht ({0}). Schließe die App und öffne sie erneut.|Le son ne démarre pas ({0}). Ferme l'app puis rouvre-la.|El sonido no arranca ({0}). Cierra la app y vuelve a abrirla.|L'audio non parte ({0}). Chiudi l'app e riaprila.|O som não inicia ({0}). Feche o app e abra de novo.
Speel level {0}|Level {0} spielen|Jouer niveau {0}|Jugar nivel {0}|Gioca livello {0}|Jogar nível {0}
Je hebt {0}|Du hast {0}|Tu as {0}|Tienes {0}|Hai {0}|Você tem {0}
Munten halen|Münzen holen|Obtenir des pièces|Conseguir monedas|Ottieni monete|Obter moedas
Stijl|Stil|Style|Estilo|Stile|Estilo
Slokgeluiden|Schluckgeräusche|Sons de gloup|Sonidos al tragar|Suoni di ingoio|Sons de engolir
Tik om te luisteren.|Tippe zum Anhören.|Touche pour écouter.|Toca para escuchar.|Tocca per ascoltare.|Toque para ouvir.
Levensecht|Lebensecht|Réaliste|Realista|Realistico|Realista
Boeren|Rülpser|Rots|Eructos|Rutti|Arrotos
Dieren|Tiere|Animaux|Animales|Animali|Animais
Munten|Münzen|Pièces|Monedas|Monete|Moedas
Power-uppakket|Power-up-Paket|Pack de bonus|Pack de poderes|Pacchetto poteri|Pacote de poderes
5 van elke power-up|5 von jedem Power-up|5 bonus de chaque|5 de cada poder|5 di ogni potere|5 de cada poder
{0}% voordeel|{0} % günstiger|{0} % d'économie|Ahorras {0} %|Risparmi {0}%|Economize {0}%
Voordeel vergeleken met het kleinste muntpakket.|Ersparnis im Vergleich zum kleinsten Münzpaket.|Économie par rapport au plus petit pack de pièces.|Ahorro respecto al pack de monedas más pequeño.|Risparmio rispetto al pacchetto di monete più piccolo.|Economia em relação ao menor pacote de moedas.
Slokeffecten|Schluckeffekte|Effets de gloup|Efectos al tragar|Effetti di ingoio|Efeitos de engolir
Springt op bij alles wat je opslokt.|Erscheint bei allem, was du verschluckst.|Apparaît à chaque chose avalée.|Aparece con todo lo que te tragas.|Compare con tutto ciò che ingoi.|Aparece em tudo que você engole.
Landskins|Länder-Skins|Skins de pays|Aspectos de países|Skin dei paesi|Skins de países
Niet te koop: haal alle 30 sterren in een land.|Nicht käuflich: Hole alle 30 Sterne in einem Land.|Pas à vendre : gagne les 30 étoiles d'un pays.|No se vende: consigue las 30 estrellas de un país.|Non in vendita: ottieni tutte le 30 stelle di un paese.|Não está à venda: ganhe as 30 estrelas de um país.
Haal 30 sterren in {0}|Hole 30 Sterne: {0}|Gagne 30 étoiles : {0}|Consigue 30 estrellas: {0}|Ottieni 30 stelle: {0}|Ganhe 30 estrelas: {0}
{0} van 30 ★|{0} von 30 ★|{0} sur 30 ★|{0} de 30 ★|{0} su 30 ★|{0} de 30 ★
Nieuwe landskin: {0}|Neuer Länder-Skin: {0}|Nouveau skin de pays : {0}|Nuevo aspecto de país: {0}|Nuova skin del paese: {0}|Nova skin de país: {0}
Je hebt nu 5 extra van elke power-up.|Du hast jetzt 5 mehr von jedem Power-up.|Tu as maintenant 5 bonus de plus de chaque.|Ahora tienes 5 más de cada poder.|Ora hai 5 poteri in più di ogni tipo.|Agora você tem mais 5 de cada poder.
Geen|Keiner|Aucun|Ninguno|Nessuno|Nenhum
Confetti|Konfetti|Confettis|Confeti|Coriandoli|Confete
Bubbels|Blasen|Bulles|Burbujas|Bolle|Bolhas
Hartjes|Herzen|Cœurs|Corazones|Cuori|Corações
Sterretjes|Sterne|Étoiles|Estrellas|Stelline|Estrelinhas
Bloesem|Blüten|Pétales|Pétalos|Petali|Pétalas
Sneeuw|Schnee|Neige|Nieve|Neve|Neve
Vonken|Funken|Étincelles|Chispas|Scintille|Faíscas
Muzieknoten|Musiknoten|Notes|Notas|Note|Notas
1 level kan nog beter|1 Level geht noch besser|1 niveau à améliorer|1 nivel por mejorar|1 livello da migliorare|1 nível a melhorar
{0} levels kunnen nog beter|{0} Level gehen noch besser|{0} niveaux à améliorer|{0} niveles por mejorar|{0} livelli da migliorare|{0} níveis a melhorar
3 sterren: houd {0} over|3 Sterne: {0} übrig behalten|3 étoiles : garde {0}|3 estrellas: que sobren {0}|3 stelle: conserva {0}|3 estrelas: guarde {0}
Skins|Skins|Skins|Aspectos|Skin|Skins
Gebruiken|Verwenden|Utiliser|Usar|Usa|Usar
In gebruik|In Gebrauch|Utilisé|En uso|In uso|Em uso
Van jou|Gehört dir|À toi|Tuyo|Tuo|Seu
Ontgrendelen voor {0}|Freischalten für {0}|Débloquer pour {0}|Desbloquear por {0}|Sblocca per {0}|Desbloquear por {0}
Nog {0} nodig|Noch {0} nötig|Il manque {0}|Faltan {0}|Mancano {0}|Faltam {0}
Ontgrendeld: {0}|Freigeschaltet: {0}|Débloqué : {0}|Desbloqueado: {0}|Sbloccato: {0}|Desbloqueado: {0}
Klassiek|Klassisch|Classique|Clásico|Classico|Clássico
Delfts blauw|Delfter Blau|Bleu de Delft|Azul de Delft|Blu di Delft|Azul de Delft
Kaas|Käse|Fromage|Queso|Formaggio|Queijo
Fietsband|Reifen|Pneu de vélo|Rueda de bici|Copertone|Pneu de bike
Zuurstok|Zuckerstange|Sucre d'orge|Bastón dulce|Bastoncino|Bengala doce
Donut|Donut|Donut|Dónut|Ciambella|Rosquinha
Reddingsboei|Rettungsring|Bouée|Salvavidas|Salvagente|Boia
Bloem|Blume|Fleur|Flor|Fiore|Flor
Pizza|Pizza|Pizza|Pizza|Pizza|Pizza
Voetbal|Fußball|Football|Fútbol|Calcio|Futebol
Kikker|Frosch|Grenouille|Rana|Rana|Sapo
Kat|Katze|Chat|Gato|Gatto|Gato
IJskristal|Eiskristall|Cristal de glace|Cristal de hielo|Cristallo|Cristal de gelo
Lava|Lava|Lave|Lava|Lava|Lava
Haai|Hai|Requin|Tiburón|Squalo|Tubarão
Regenboog|Regenbogen|Arc-en-ciel|Arcoíris|Arcobaleno|Arco-íris
Robot|Roboter|Robot|Robot|Robot|Robô
Ruimte|Weltraum|Espace|Espacio|Spazio|Espaço
Koningskroon|Krone|Couronne|Corona|Corona|Coroa
Draak|Drache|Dragon|Dragón|Drago|Dragão
Wereldreiziger|Weltreise|Globe-trotter|Trotamundos|Giramondo|Volta ao mundo
Alles zonder filmpjes|Alles ohne Videos|Tout sans vidéos|Todo sin vídeos|Tutto senza video|Tudo sem vídeos
Dubbele munten na elk level|Doppelte Münzen nach jedem Level|Pièces doublées après chaque niveau|Monedas dobles tras cada nivel|Monete doppie dopo ogni livello|Moedas em dobro após cada nível
Gratis 20 seconden doorspelen|Gratis 20 Sekunden weiterspielen|20 secondes de plus, gratuites|20 segundos más gratis|20 secondi in più gratis|Mais 20 segundos grátis
Elke dag een dubbel cadeau|Jeden Tag ein doppeltes Geschenk|Un cadeau double chaque jour|Regalo doble cada día|Un regalo doppio ogni giorno|Presente em dobro todo dia
Tot 200 gratis munten per dag|Bis zu 200 Gratis-Münzen pro Tag|Jusqu'à 200 pièces gratuites par jour|Hasta 200 monedas gratis al día|Fino a 200 monete gratis al giorno|Até 200 moedas grátis por dia
Eén keer betalen, voor altijd.|Einmal zahlen, für immer.|Un seul achat, pour toujours.|Un solo pago, para siempre.|Paghi una volta, per sempre.|Pague uma vez, para sempre.
Of speel het vrij met {0}|Oder freischalten mit {0}|Ou débloque avec {0}|O desbloquéalo con {0}|O sblocca con {0}|Ou desbloqueie com {0}
Alles zonder filmpjes staat aan. Bedankt!|Alles ohne Videos ist aktiv. Danke!|Tout sans vidéos est activé. Merci !|Todo sin vídeos está activado. ¡Gracias!|Tutto senza video è attivo. Grazie!|Tudo sem vídeos está ativado. Obrigado!
Aankopen herstellen|Käufe wiederherstellen|Restaurer les achats|Restaurar compras|Ripristina acquisti|Restaurar compras
Er is geen eerdere aankoop gevonden.|Kein früherer Kauf gefunden.|Aucun achat précédent trouvé.|No se encontró ninguna compra anterior.|Nessun acquisto precedente trovato.|Nenhuma compra anterior encontrada.
Herstellen is niet gelukt.|Wiederherstellen fehlgeschlagen.|La restauration a échoué.|No se pudo restaurar.|Ripristino non riuscito.|Não foi possível restaurar.
Verdubbel je munten|Münzen verdoppeln|Double tes pièces|Duplica tus monedas|Raddoppia le monete|Dobre suas moedas
Gratis doorspelen|Gratis weiterspielen|Continuer gratuitement|Seguir gratis|Continua gratis|Continuar grátis
40 munten gratis|40 Münzen gratis|40 pièces gratuites|40 monedas gratis|40 monete gratis|40 moedas grátis
Dubbel cadeau|Doppeltes Geschenk|Cadeau double|Regalo doble|Regalo doppio|Presente em dobro
Gratis: {0}|Gratis: {0}|Gratuit : {0}|Gratis: {0}|Gratis: {0}|Grátis: {0}
40 munten gratis (vandaag nog {0}×)|40 Münzen gratis (heute noch {0}×)|40 pièces gratuites (encore {0}× aujourd'hui)|40 monedas gratis (hoy quedan {0})|40 monete gratis (oggi ancora {0}×)|40 moedas grátis (hoje ainda {0}×)
Morgen zijn er weer gratis munten|Morgen gibt es wieder Gratis-Münzen|D'autres pièces gratuites demain|Mañana habrá más monedas gratis|Domani altre monete gratis|Amanhã tem mais moedas grátis
Dagelijks cadeau|Tägliches Geschenk|Cadeau du jour|Regalo diario|Regalo del giorno|Presente diário
Elke dag ligt er iets voor je klaar. Een dag overslaan kost je niets.|Jeden Tag liegt etwas für dich bereit. Einen Tag auszulassen kostet dich nichts.|Une surprise t'attend chaque jour. Sauter un jour ne te coûte rien.|Cada día hay algo para ti. Saltarte un día no te cuesta nada.|Ogni giorno c'è qualcosa per te. Saltare un giorno non ti costa nulla.|Todo dia tem algo para você. Pular um dia não custa nada.
Pakken|Abholen|Prendre|Recoger|Prendi|Pegar
Later|Später|Plus tard|Más tarde|Più tardi|Mais tarde
Dag {0}|Tag {0}|Jour {0}|Día {0}|Giorno {0}|Dia {0}
Gekregen: {0}|Erhalten: {0}|Reçu : {0}|Has recibido: {0}|Ricevuto: {0}|Recebido: {0}
Dubbel cadeau met testreclame|Doppelt mit Testwerbung|Cadeau double avec pub test|Regalo doble con anuncio de prueba|Doppio con annuncio di prova|Em dobro com anúncio de teste
Dubbel cadeau met een filmpje|Doppelt mit einem Video|Cadeau double avec une vidéo|Regalo doble con un vídeo|Regalo doppio con un video|Presente em dobro com um vídeo
Gratis met testreclame: {0}|Gratis mit Testwerbung: {0}|Gratuit avec pub test : {0}|Gratis con anuncio de prueba: {0}|Gratis con annuncio di prova: {0}|Grátis com anúncio de teste: {0}
Gratis met een filmpje: {0}|Gratis mit einem Video: {0}|Gratuit avec une vidéo : {0}|Gratis con un vídeo: {0}|Gratis con un video: {0}|Grátis com um vídeo: {0}
Testreclame|Testwerbung|Pub test|Anuncio de prueba|Annuncio di prova|Anúncio de teste
Dit is geen echte advertentie. In de app en op de website komt hier later een filmpje.|Das ist keine echte Werbung. In der App und auf der Website kommt hier später ein Video.|Ce n'est pas une vraie publicité. Une vidéo apparaîtra ici plus tard dans l'app et sur le site.|Este no es un anuncio real. Más adelante aquí habrá un vídeo en la app y en la web.|Questo non è un vero annuncio. Più avanti qui ci sarà un video nell'app e sul sito.|Este não é um anúncio real. Mais tarde haverá um vídeo aqui no app e no site.
Verdubbel je munten met een filmpje|Münzen verdoppeln mit einem Video|Double tes pièces avec une vidéo|Duplica tus monedas con un vídeo|Raddoppia le monete con un video|Dobre suas moedas com um vídeo
Verdubbel je munten met testreclame|Münzen verdoppeln mit Testwerbung|Double tes pièces avec une pub test|Duplica tus monedas con anuncio de prueba|Raddoppia le monete con annuncio di prova|Dobre suas moedas com anúncio de teste
Testreclame kijken|Testwerbung ansehen|Voir une pub test|Ver anuncio de prueba|Guarda annuncio di prova|Ver anúncio de teste
Filmpje kijken|Video ansehen|Voir une vidéo|Ver un vídeo|Guarda un video|Ver um vídeo
Testreclame kijken: 40 munten|Testwerbung ansehen: 40 Münzen|Voir une pub test : 40 pièces|Ver anuncio de prueba: 40 monedas|Guarda annuncio di prova: 40 monete|Ver anúncio de teste: 40 moedas
Filmpje kijken: 40 munten|Video ansehen: 40 Münzen|Voir une vidéo : 40 pièces|Ver un vídeo: 40 monedas|Guarda un video: 40 monete|Ver um vídeo: 40 moedas
Er is nu geen filmpje. Probeer het later nog eens.|Gerade ist kein Video verfügbar. Versuche es später noch einmal.|Aucune vidéo disponible. Réessaie plus tard.|Ahora no hay ningún vídeo. Inténtalo más tarde.|Nessun video disponibile. Riprova più tardi.|Nenhum vídeo disponível agora. Tente mais tarde.
Filmpje niet afgekeken, dus geen beloning.|Video nicht zu Ende gesehen, daher keine Belohnung.|Vidéo non terminée, donc pas de récompense.|No has visto el vídeo entero, así que no hay recompensa.|Video non finito, quindi nessun premio.|O vídeo não terminou, então não há recompensa.
Nog {0}|Noch {0}|Encore {0}|Quedan {0}|Ancora {0}|Faltam {0}
Sluiten en beloning pakken|Schließen und Belohnung abholen|Fermer et prendre la récompense|Cerrar y recoger la recompensa|Chiudi e prendi il premio|Fechar e pegar a recompensa
Groter beginnen|Größerer Start|Départ géant|Empezar más grande|Inizia più grande|Começar maior
Start twee maten groter|Starte zwei Größen größer|Commence deux tailles au-dessus|Empieza dos tallas más grande|Parti due taglie più grande|Comece dois tamanhos maior
20 seconden extra|20 Sekunden mehr|20 secondes de plus|20 segundos más|20 secondi in più|20 segundos a mais
Meer tijd op de klok|Mehr Zeit auf der Uhr|Plus de temps au chrono|Más tiempo en el reloj|Più tempo a disposizione|Mais tempo no relógio
Tijd stopzetten|Zeit anhalten|Arrêter le temps|Parar el tiempo|Ferma il tempo|Parar o tempo
De klok staat 10 seconden stil|Die Uhr steht 10 Sekunden still|Le chrono s'arrête 10 secondes|El reloj se para 10 segundos|Il tempo si ferma per 10 secondi|O relógio para por 10 segundos
Magneet|Magnet|Aimant|Imán|Magnete|Ímã
Trekt 10 seconden alles aan wat past|Zieht 10 Sekunden lang alles an, was passt|Attire pendant 10 secondes tout ce qui passe|Atrae durante 10 segundos todo lo que cabe|Attira per 10 secondi tutto ciò che ci sta|Atrai por 10 segundos tudo que cabe
Reuzengat|Riesenloch|Trou géant|Agujero gigante|Buco gigante|Buraco gigante
10 seconden lang twee maten groter|10 Sekunden lang zwei Größen größer|Deux tailles de plus pendant 10 secondes|Dos tallas más durante 10 segundos|Due taglie in più per 10 secondi|Dois tamanhos maior por 10 segundos
{0}. Je hebt er {1}.|{0}. Du hast {1}.|{0}. Tu en as {1}.|{0}. Tienes {1}.|{0}. Ne hai {1}.|{0}. Você tem {1}.
Koop {0} voor {1} munten|{0} für {1} Münzen kaufen|Acheter {0} pour {1} pièces|Comprar {0} por {1} monedas|Compra {0} per {1} monete|Comprar {0} por {1} moedas
{0} munten|{0} Münzen|{0} pièces|{0} monedas|{0} monete|{0} moedas
Betaald. Je munten zijn bijgeschreven.|Bezahlt. Deine Münzen wurden gutgeschrieben.|Payé. Tes pièces ont été ajoutées.|Pagado. Se han añadido tus monedas.|Pagato. Le monete sono state aggiunte.|Pago. Suas moedas foram adicionadas.
De aankoop wacht nog op goedkeuring.|Der Kauf wartet noch auf Genehmigung.|L'achat attend une approbation.|La compra está pendiente de aprobación.|L'acquisto è in attesa di approvazione.|A compra aguarda aprovação.
De aankoop is niet gelukt.|Der Kauf ist fehlgeschlagen.|L'achat a échoué.|La compra no se ha completado.|L'acquisto non è riuscito.|A compra não foi concluída.
3D werkt niet in deze browser.|3D funktioniert in diesem Browser nicht.|La 3D ne fonctionne pas dans ce navigateur.|El 3D no funciona en este navegador.|Il 3D non funziona in questo browser.|O 3D não funciona neste navegador.
Laden mislukt. Vernieuw de pagina.|Laden fehlgeschlagen. Lade die Seite neu.|Échec du chargement. Actualise la page.|Error al cargar. Actualiza la página.|Caricamento non riuscito. Aggiorna la pagina.|Falha ao carregar. Atualize a página.
Maat {0}|Größe {0}|Taille {0}|Talla {0}|Taglia {0}|Tamanho {0}
Maat {0}!|Größe {0}!|Taille {0} !|¡Talla {0}!|Taglia {0}!|Tamanho {0}!
Slok <b>{0}</b> op|Verschlucke <b>{0}</b>|Avale <b>{0}</b>|Trágate <b>{0}</b>|Ingoia <b>{0}</b>|Engula <b>{0}</b>
Slok!|Schluck!|Gloup !|¡Glup!|Gulp!|Glup!
Gehaald!|Geschafft!|Réussi !|¡Conseguido!|Fatto!|Conseguiu!
Groei!|Wachse!|Grandis !|¡Crece!|Cresci!|Cresça!
Slok ze op!|Verschluck sie!|Avale-les !|¡Trágatelos!|Ingoiali!|Engula tudo!
Groei tot <b>maat {0}</b>|Wachse bis <b>Größe {0}</b>|Atteins la <b>taille {0}</b>|Crece hasta la <b>talla {0}</b>|Cresci fino alla <b>taglia {0}</b>|Cresça até o <b>tamanho {0}</b>
{0} van 3 sterren|{0} von 3 Sternen|{0} étoiles sur 3|{0} de 3 estrellas|{0} stelle su 3|{0} de 3 estrelas
{0} van 30 sterren|{0} von 30 Sternen|{0} étoiles sur 30|{0} de 30 estrellas|{0} stelle su 30|{0} de 30 estrelas
Speel eerst {0} uit|Zuerst abschließen: {0}|À finir d'abord : {0}|Completa antes: {0}|Completa prima: {0}|Complete antes: {0}
{0}, level {1}|{0}, Level {1}|{0}, niveau {1}|{0}, nivel {1}|{0}, livello {1}|{0}, nível {1}
{0}, level {1}, nog dicht|{0}, Level {1}, noch gesperrt|{0}, niveau {1}, verrouillé|{0}, nivel {1}, bloqueado|{0}, livello {1}, bloccato|{0}, nível {1}, bloqueado
Je hebt {0} de tijd|Du hast {0} Zeit|Tu as {0}|Tienes {0} de tiempo|Hai {0} di tempo|Você tem {0} de tempo
{0} is op!|{0}: alles weg!|{0} : tout avalé !|{0}: ¡todo tragado!|{0}: tutto ingoiato!|{0}: tudo engolido!
Level gehaald!|Level geschafft!|Niveau réussi !|¡Nivel superado!|Livello superato!|Nível concluído!
Volgende bestemming: {0}.|Nächstes Ziel: {0}.|Prochaine destination : {0}.|Próximo destino: {0}.|Prossima meta: {0}.|Próximo destino: {0}.
Je hebt de hele wereld opgeslokt.|Du hast die ganze Welt verschluckt.|Tu as avalé le monde entier.|Te has tragado el mundo entero.|Hai ingoiato il mondo intero.|Você engoliu o mundo inteiro.
Nog {0} over. Je verdient {1}|Noch {0} übrig. Du verdienst {1}|Il reste {0}. Tu gagnes {1}|Quedaban {0}. Ganas {1}|Restano {0}. Guadagni {1}|Sobraram {0}. Você ganha {1}
Verdubbeld! Je verdient samen {0}|Verdoppelt! Du verdienst insgesamt {0}|Doublé ! Tu gagnes {0} au total|¡Duplicado! Ganas {0} en total|Raddoppiato! In totale guadagni {0}|Dobrado! Você ganha {0} no total
Voor {0}|Für {0}|Pour {0}|Por {0}|Per {0}|Por {0}
Nederland|Niederlande|Pays-Bas|Países Bajos|Paesi Bassi|Holanda
België|Belgien|Belgique|Bélgica|Belgio|Bélgica
Frankrijk|Frankreich|France|Francia|Francia|França
Engeland|England|Angleterre|Inglaterra|Inghilterra|Inglaterra
Duitsland|Deutschland|Allemagne|Alemania|Germania|Alemanha
Denemarken|Dänemark|Danemark|Dinamarca|Danimarca|Dinamarca
Italië|Italien|Italie|Italia|Italia|Itália
Spanje|Spanien|Espagne|España|Spagna|Espanha
Griekenland|Griechenland|Grèce|Grecia|Grecia|Grécia
Turkije|Türkei|Turquie|Turquía|Turchia|Turquia
Egypte|Ägypten|Égypte|Egipto|Egitto|Egito
Zuid-Afrika|Südafrika|Afrique du Sud|Sudáfrica|Sudafrica|África do Sul
India|Indien|Inde|India|India|Índia
China|China|Chine|China|Cina|China
Japan|Japan|Japon|Japón|Giappone|Japão
Australië|Australien|Australie|Australia|Australia|Austrália
Brazilië|Brasilien|Brésil|Brasil|Brasile|Brasil
Mexico|Mexiko|Mexique|México|Messico|México
Amerika|Amerika|Amérique|América|America|América
de Domtoren|den Domturm|la tour du Dom|la Torre del Dom|la Torre del Duomo|a Torre Dom
het Belfort|den Belfried|le Beffroi|el Campanario|il Campanile|o Campanário
de Eiffeltoren|den Eiffelturm|la tour Eiffel|la Torre Eiffel|la Torre Eiffel|a Torre Eiffel
de Big Ben|den Big Ben|Big Ben|el Big Ben|il Big Ben|o Big Ben
de Brandenburger Tor|das Brandenburger Tor|la porte de Brandebourg|la Puerta de Brandeburgo|la Porta di Brandeburgo|o Portão de Brandemburgo
de Ronde Toren|den Runden Turm|la Tour ronde|la Torre Redonda|la Torre Rotonda|a Torre Redonda
de Toren van Pisa|den Turm von Pisa|la tour de Pise|la Torre de Pisa|la Torre di Pisa|a Torre de Pisa
de Torre del Oro|den Torre del Oro|la Torre del Oro|la Torre del Oro|la Torre del Oro|a Torre del Oro
het Parthenon|den Parthenon|le Parthénon|el Partenón|il Partenone|o Partenon
de Galatatoren|den Galataturm|la tour de Galata|la Torre de Gálata|la Torre di Galata|a Torre de Gálata
de Piramide|die Pyramide|la Pyramide|la Pirámide|la Piramide|a Pirâmide
de Tafelberg|den Tafelberg|la montagne de la Table|la Montaña de la Mesa|la Montagna della Tavola|a Montanha da Mesa
de Taj Mahal|das Taj Mahal|le Taj Mahal|el Taj Mahal|il Taj Mahal|o Taj Mahal
de Chinese Muur|die Chinesische Mauer|la Grande Muraille|la Gran Muralla|la Grande Muraglia|a Grande Muralha
het Kasteel van Himeji|die Burg Himeji|le château de Himeji|el Castillo Himeji|il Castello di Himeji|o Castelo de Himeji
de Harbour Bridge|die Harbour Bridge|le Harbour Bridge|el Harbour Bridge|l'Harbour Bridge|a Harbour Bridge
de Suikerbroodberg|den Zuckerhut|le Pain de Sucre|el Pan de Azúcar|il Pan di Zucchero|o Pão de Açúcar
de Piramide van Kukulkan|die Pyramide des Kukulcán|la pyramide de Kukulcán|la Pirámide de Kukulcán|la Piramide di Kukulkan|a Pirâmide de Kukulcán
het Vrijheidsbeeld|die Freiheitsstatue|la statue de la Liberté|la Estatua de la Libertad|la Statua della Libertà|a Estátua da Liberdade
eend|Ente|canard|pato|anatra|pato
eenden|Enten|canards|patos|anatre|patos
paaltje|Poller|poteau|bolardo|paletto|poste
paaltjes|Poller|poteaux|bolardos|paletti|postes
brievenbus|Briefkasten|boîte aux lettres|buzón|cassetta postale|caixa de correio
brievenbussen|Briefkästen|boîtes aux lettres|buzones|cassette postali|caixas de correio
lantaarnpaal|Laterne|lampadaire|farola|lampione|poste de luz
lantaarnpalen|Laternen|lampadaires|farolas|lampioni|postes de luz
bankje|Bank|banc|banco|panchina|banco
bankjes|Bänke|bancs|bancos|panchine|bancos
boom|Baum|arbre|árbol|albero|árvore
bomen|Bäume|arbres|árboles|alberi|árvores
auto|Auto|voiture|coche|auto|carro
auto's|Autos|voitures|coches|auto|carros
marktkraam|Marktstand|étal|puesto|bancarella|barraca
marktkramen|Marktstände|étals|puestos|bancarelle|barracas
boot|Boot|bateau|barco|barca|barco
boten|Boote|bateaux|barcos|barche|barcos
huis|Haus|maison|casa|casa|casa
huizen|Häuser|maisons|casas|case|casas
tulp|Tulpe|tulipe|tulipán|tulipano|tulipa
tulpen|Tulpen|tulipes|tulipanes|tulipani|tulipas
klomp|Holzschuh|sabot|zueco|zoccolo|tamanco
klompen|Holzschuhe|sabots|zuecos|zoccoli|tamancos
kaas|Käse|fromage|queso|formaggio|queijo
kazen|Käse|fromages|quesos|formaggi|queijos
bonbon|Praline|chocolat|bombón|cioccolatino|bombom
bonbons|Pralinen|chocolats|bombones|cioccolatini|bombons
wafel|Waffel|gaufre|gofre|cialda|waffle
wafels|Waffeln|gaufres|gofres|cialde|waffles
zak friet|Tüte Pommes|cornet de frites|cucurucho de patatas|cono di patatine|cone de batata
zakken friet|Tüten Pommes|cornets de frites|cucuruchos de patatas|coni di patatine|cones de batata
lavendel|Lavendel|lavande|lavanda|lavanda|lavanda
lavendels|Lavendel|lavandes|lavandas|lavande|lavandas
stokbrood|Baguette|baguette|baguette|baguette|baguete
stokbroden|Baguettes|baguettes|baguettes|baguette|baguetes
croissant|Croissant|croissant|cruasán|croissant|croissant
croissants|Croissants|croissants|cruasanes|croissant|croissants
theekop|Teetasse|tasse de thé|taza de té|tazza da tè|xícara de chá
theekoppen|Teetassen|tasses de thé|tazas de té|tazze da tè|xícaras de chá
bolhoed|Melone|chapeau melon|bombín|bombetta|chapéu-coco
bolhoeden|Melonen|chapeaux melon|bombines|bombette|chapéus-coco
paraplu|Regenschirm|parapluie|paraguas|ombrello|guarda-chuva
paraplu's|Regenschirme|parapluies|paraguas|ombrelli|guarda-chuvas
pretzel|Brezel|bretzel|pretzel|pretzel|pretzel
pretzels|Brezeln|bretzels|pretzels|pretzel|pretzels
braadworst|Bratwurst|saucisse|salchicha|salsiccia|salsicha
braadworsten|Bratwürste|saucisses|salchichas|salsicce|salsichas
tuinkabouter|Gartenzwerg|nain de jardin|gnomo|gnomo|gnomo
tuinkabouters|Gartenzwerge|nains de jardin|gnomos|gnomi|gnomos
citroen|Zitrone|citron|limón|limone|limão
citroenen|Zitronen|citrons|limones|limoni|limões
haring|Hering|hareng|arenque|aringa|arenque
haringen|Heringe|harengs|arenques|aringhe|arenques
ijsje|Eis|glace|helado|gelato|sorvete
ijsjes|Eis|glaces|helados|gelati|sorvetes
pizza|Pizza|pizza|pizza|pizza|pizza
pizza's|Pizzen|pizzas|pizzas|pizze|pizzas
amfoor|Amphore|amphore|ánfora|anfora|ânfora
amforen|Amphoren|amphores|ánforas|anfore|ânforas
sinaasappel|Orange|orange|naranja|arancia|laranja
sinaasappels|Orangen|oranges|naranjas|arance|laranjas
gitaar|Gitarre|guitare|guitarra|chitarra|violão
gitaren|Gitarren|guitares|guitarras|chitarre|violões
waaier|Fächer|éventail|abanico|ventaglio|leque
waaiers|Fächer|éventails|abanicos|ventagli|leques
vis|Fisch|poisson|pez|pesce|peixe
vissen|Fische|poissons|peces|pesci|peixes
theeglas|Teeglas|verre à thé|vaso de té|bicchiere da tè|copo de chá
theeglazen|Teegläser|verres à thé|vasos de té|bicchieri da tè|copos de chá
kat|Katze|chat|gato|gatto|gato
katten|Katzen|chats|gatos|gatti|gatos
tapijt|Teppich|tapis|alfombra|tappeto|tapete
tapijten|Teppiche|tapis|alfombras|tappeti|tapetes
kist dadels|Kiste Datteln|caisse de dattes|caja de dátiles|cassa di datteri|caixa de tâmaras
kisten dadels|Kisten Datteln|caisses de dattes|cajas de dátiles|casse di datteri|caixas de tâmaras
vaas|Vase|vase|jarrón|vaso|vaso
vazen|Vasen|vases|jarrones|vasi|vasos
trommel|Trommel|tambour|tambor|tamburo|tambor
trommels|Trommeln|tambours|tambores|tamburi|tambores
protea|Protea|protéa|protea|protea|protea
protea's|Proteen|protéas|proteas|protee|proteas
pinguïn|Pinguin|manchot|pingüino|pinguino|pinguim
pinguïns|Pinguine|manchots|pingüinos|pinguini|pinguins
lotus|Lotus|lotus|loto|loto|lótus
lotussen|Lotusblüten|lotus|lotos|loti|lótus
schaal kruiden|Schale Gewürze|bol d'épices|cuenco de especias|ciotola di spezie|tigela de temperos
schalen kruiden|Schalen Gewürze|bols d'épices|cuencos de especias|ciotole di spezie|tigelas de temperos
kom noedels|Schüssel Nudeln|bol de nouilles|bol de fideos|ciotola di noodles|tigela de macarrão
kommen noedels|Schüsseln Nudeln|bols de nouilles|boles de fideos|ciotole di noodles|tigelas de macarrão
lampion|Lampion|lanterne|farolillo|lanterna|lanterna
lampionnen|Lampions|lanternes|farolillos|lanterne|lanternas
panda|Panda|panda|panda|panda|panda
panda's|Pandas|pandas|pandas|panda|pandas
sushi|Sushi|sushi|sushi|sushi|sushi
sushi's|Sushis|sushis|sushis|sushi|sushis
daruma-pop|Daruma|daruma|daruma|daruma|daruma
daruma-poppen|Darumas|darumas|darumas|daruma|darumas
boemerang|Bumerang|boomerang|bumerán|boomerang|bumerangue
boemerangs|Bumerangs|boomerangs|bumeranes|boomerang|bumerangues
surfplank|Surfbrett|planche de surf|tabla de surf|tavola da surf|prancha de surfe
surfplanken|Surfbretter|planches de surf|tablas de surf|tavole da surf|pranchas de surfe
koala|Koala|koala|koala|koala|coala
koala's|Koalas|koalas|koalas|koala|coalas
kokosnoot|Kokosnuss|noix de coco|coco|noce di cocco|coco
kokosnoten|Kokosnüsse|noix de coco|cocos|noci di cocco|cocos
voetbal|Fußball|ballon de foot|balón de fútbol|pallone|bola de futebol
voetballen|Fußbälle|ballons de foot|balones de fútbol|palloni|bolas de futebol
ananas|Ananas|ananas|piña|ananas|abacaxi
ananassen|Ananas|ananas|piñas|ananas|abacaxis
cactusje|Kaktus|petit cactus|cactus pequeño|piccolo cactus|cacto pequeno
cactusjes|Kakteen|petits cactus|cactus pequeños|piccoli cactus|cactos pequenos
sombrero|Sombrero|sombrero|sombrero mexicano|sombrero|sombreiro
sombrero's|Sombreros|sombreros|sombreros mexicanos|sombreri|sombreiros
taco|Taco|taco|taco|taco|taco
taco's|Tacos|tacos|tacos|tacos|tacos
honkbal|Baseball|balle de baseball|pelota de béisbol|palla da baseball|bola de beisebol
honkballen|Basebälle|balles de baseball|pelotas de béisbol|palle da baseball|bolas de beisebol
hotdog|Hotdog|hot-dog|perrito caliente|hot dog|cachorro-quente
hotdogs|Hotdogs|hot-dogs|perritos calientes|hot dog|cachorros-quentes
donut|Donut|donut|dónut|ciambella|rosquinha
donuts|Donuts|donuts|dónuts|ciambelle|rosquinhas
fiets|Fahrrad|vélo|bicicleta|bicicletta|bicicleta
fietsen|Fahrräder|vélos|bicicletas|biciclette|bicicletas
scooter|Motorroller|scooter|scooter|scooter|scooter
scooters|Motorroller|scooters|scooters|scooter|scooters
kameel|Kamel|chameau|camello|cammello|camelo
kamelen|Kamele|chameaux|camellos|cammelli|camelos
olifant|Elefant|éléphant|elefante|elefante|elefante
olifanten|Elefanten|éléphants|elefantes|elefanti|elefantes
tuktuk|Tuk-Tuk|tuk-tuk|tuk-tuk|tuk-tuk|tuk-tuk
tuktuks|Tuk-Tuks|tuk-tuks|tuk-tuks|tuk-tuk|tuk-tuks
riksja|Rikscha|pousse-pousse|rickshaw|risciò|riquixá
riksja's|Rikschas|pousse-pousse|rickshaws|risciò|riquixás
kangoeroe|Känguru|kangourou|canguro|canguro|canguru
kangoeroes|Kängurus|kangourous|canguros|canguri|cangurus
tram|Straßenbahn|tram|tranvía|tram|bonde
trams|Straßenbahnen|trams|tranvías|tram|bondes
bus|Bus|bus|autobús|autobus|ônibus
bussen|Busse|bus|autobuses|autobus|ônibus
dubbeldekker|Doppeldecker|bus à impériale|autobús de dos pisos|autobus a due piani|ônibus de dois andares
dubbeldekkers|Doppeldecker|bus à impériale|autobuses de dos pisos|autobus a due piani|ônibus de dois andares
trein|Zug|train|tren|treno|trem
treinen|Züge|trains|trenes|treni|trens
schoolbus|Schulbus|bus scolaire|autobús escolar|scuolabus|ônibus escolar
schoolbussen|Schulbusse|bus scolaires|autobuses escolares|scuolabus|ônibus escolares
molen|Windmühle|moulin|molino|mulino|moinho
molens|Windmühlen|moulins|molinos|mulini|moinhos
kerk|Kirche|église|iglesia|chiesa|igreja
kerken|Kirchen|églises|iglesias|chiese|igrejas
paleis|Palast|palais|palacio|palazzo|palácio
paleizen|Paläste|palais|palacios|palazzi|palácios
kasteel|Burg|château|castillo|castello|castelo
kastelen|Burgen|châteaux|castillos|castelli|castelos
palazzo|Palazzo|palazzo|palazzo|palazzo|palazzo
palazzo's|Palazzi|palazzi|palazzi|palazzi|palazzi
fort|Festung|fort|fuerte|forte|forte
forten|Festungen|forts|fuertes|forti|fortes
landhuis|Landhaus|manoir|casa de campo|villa|casa de campo
landhuizen|Landhäuser|manoirs|casas de campo|ville|casas de campo
pagode|Pagode|pagode|pagoda|pagoda|pagode
pagodes|Pagoden|pagodes|pagodas|pagode|pagodes
wolkenkrabber|Wolkenkratzer|gratte-ciel|rascacielos|grattacielo|arranha-céu
wolkenkrabbers|Wolkenkratzer|gratte-ciel|rascacielos|grattacieli|arranha-céus
Haal eerst level {0}|Erst Level {0} schaffen|Termine d'abord le niveau {0}|Completa antes el nivel {0}|Completa prima il livello {0}|Complete antes o nível {0}
Zonder klok|Ohne Uhr|Sans chrono|Sin reloj|Senza tempo|Sem relógio
Van klein tot reus|Von winzig zu riesig|De minuscule à géant|De diminuto a gigante|Da minuscolo a gigante|De minúsculo a gigante
+{0} seconden!|+{0} Sekunden!|+{0} secondes !|¡+{0} segundos!|+{0} secondi!|+{0} segundos!
Slok de hele stad op|Verschlucke die ganze Stadt|Avale toute la ville|Trágate toda la ciudad|Ingoia tutta la città|Engula a cidade inteira
Geen klok. Stop wanneer je wilt.|Keine Uhr. Hör auf, wann du willst.|Pas de chrono. Arrête quand tu veux.|Sin reloj. Para cuando quieras.|Senza tempo. Smetti quando vuoi.|Sem relógio. Pare quando quiser.
Je begint met {0}. Groeien geeft extra tijd.|Du startest mit {0}. Wachsen bringt extra Zeit.|Tu commences avec {0}. Grandir donne du temps.|Empiezas con {0}. Crecer da más tiempo.|Inizi con {0}. Crescere dà altro tempo.|Você começa com {0}. Crescer dá mais tempo.
{0}% leeg|{0} % leer|{0} % avalés|{0} % vacío|{0}% svuotato|{0}% vazio
Munten bij 50%, 75% en 100% leeg.|Münzen bei 50 %, 75 % und 100 %.|Des pièces à 50 %, 75 % et 100 %.|Monedas al 50 %, 75 % y 100 %.|Monete al 50%, 75% e 100%.|Moedas em 50%, 75% e 100%.
{0} is helemaal leeg!|{0}: alles leer!|{0} : tout est vide !|{0}: ¡todo vacío!|{0}: tutto vuoto!|{0}: tudo vazio!
Tijd: {0}|Zeit: {0}|Temps : {0}|Tiempo: {0}|Tempo: {0}|Tempo: {0}
hotel|Hotel|hôtel|hotel|hotel|hotel
hotels|Hotels|hôtels|hoteles|hotel|hotéis`,uit={de:{},fr:{},es:{},it:{},pt:{}};
for(const r of T.trim().split('\n')){const[nl,...w]=r.split('|');Object.keys(uit).forEach((l,i)=>uit[l][nl]=w[i])}return uit})();

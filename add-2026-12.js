// Ajouts du 2026-12-01 (cœur 1.4.105 a 1.4.112, Auction 1.3.13/1.3.14, Bags 1.2.16, Outfits 1.2.12, Maps 1.3.59).
// Usage : node add-2026-12.js   (idempotent : un id deja present n'est pas rajoute)
const fs = require('fs');
const path = require('path');
const T = {
en: {
 as_h2: "Can my class's spells and buffs show under my frame?",
 as_1: "Yes. A row of icons under your frame shows your class's own spells with their countdown and charges, as on your action bars: poisons and Slice and Dice, totems, seals and auras, armors, ammo, soul shards, healthstones, mana gems and water, Inner Fire, shouts and stances.",
 as_2: "In a fight it shows what matters then. At rest it shows only what is missing, ending or running low, with an orange edge and a dimmed icon. It never tells you which spell to cast and never makes a sound. A spark on your power bar follows the 2 second energy tick, or the 5 second rule on your mana. A druid in bear or cat form keeps mana in sight on a third bar, and a hunter's pet mood sits beside its frame, orange when it wants feeding. It all lives under Unit frames, Class assistant, on by default, and it keeps its row where your frame stands when another unit frame addon (ElvUI...) is installed.",
 it_p: "A feral druid can also choose the hybrid way of play: one gear for both forms, the cat alone and the bear in a crowd or a dungeon. The comparisons then weigh half of each. It is a choice under What you play, and those who do not choose it never see a third line.",
 fr_p: "A monster that fights nobody of yours, taken by another player, stays grey: the threat colors are only for your fights and your group's.",
 de_h2: "Can it find what sells under a merchant's price?",
 de_1: "Yes, with the Good deals tab. Add an item by dropping it from your bags on its box, with a Shift+click, or with Add to the good deals in Sell and Buy. Search them all shows, for each one, how many sell under the merchant's price, what they cost, what the merchant gives back and your gain.",
 de_2: "The purchase is guarded. Only what lies under the merchant's price is offered, never your own auctions. Buy all checks the game's final price first and buys nothing if it moved, even by a copper; then it asks you, with the cost, what the merchant gives and the gain. At a merchant, one button above his window sells back what you bought this way, and nothing else from your bags.",
 de_3: "A short Getting started guide tells the two ways of making gold at the auction house, selling back to a merchant, which is safe, and putting an item up again dearer, which is a bet, with the risks of each.",
 ge_h2: "Can it find the best piece of gear to buy for my character?",
 ge_1: "Yes, with the Gear tab. It reads the whole auction house at once, which the game allows every 15 minutes, and shows your character's sheet with, for each place, the piece worth buying: the best value or the biggest gain, your choice, for what you play (the same choice as Wanderer's tooltips). A place shows the gain on its icon and the price below, or says why it has none.",
 ge_2: "Click a place to see the piece, what it replaces, what it costs once a merchant takes back the old one, and the other choices. The pointer over a piece dresses your character in it. You can keep to what you can pay with the gold you carry, or set a price ceiling. A piece with a variant (of the Bear, of the Eagle...) is named with it and has its own price. The results stay after you close the window or reload.",
 ge_3: "WoW Forever lets no addon buy at the auction house, so Buy opens that very piece in the game's own window, where you buy it yourself.",
 se_p: "Selling also says how many others sell at the cheapest price. When enough prices stand above a cheapest one held by one or two sellers alone, often a lure to make you sell lower, the advised price skips it and takes the next one.",
 faq_q: "Can Wanderer Auction buy a piece of gear for me?",
 faq_a: "No. WoW Forever lets no addon buy at the auction house. In the Gear tab, Buy opens that very piece in the game's own window, and you buy it there.",
 bk_h2: "Which items take my armor kit or sharpening stone?",
 bk_p: "While you aim an item meant for some pieces only, an armor kit, a sharpening stone, an enchanting scroll, the items of your bags that take it stand out and the others are greyed. All come back when you cancel. The game's own judgment decides, so a piece that would refuse it is never lit. It needs an up to date Wanderer.",
 ok_h2: "Can I put an armor kit or a stone on a piece from the sheet?",
 ok_p: "Yes. On the character sheet, while you aim an armor kit, a stone or a scroll, the pieces that take it stand out and the others are greyed. A click on a piece puts the item on it, as in the game's own sheet. While an item is aimed, a click or a drag never takes a piece off by mistake, in a fight too.",
 mw_p: "In the Atlas, drag a step along the route to change its place, a gold mark showing where it will go. The step you follow stays followed."
},
fr: {
 as_h2: "Les sorts et les bonus de ma classe peuvent-ils s'afficher sous mon cadre ?",
 as_1: "Oui. Une rangée d'icônes sous votre cadre montre les sorts propres à votre classe avec leur compte à rebours et leurs charges, comme sur vos barres d'action : poisons et Débiter, totems, sceaux et auras, armures, munitions, fragments d'âme, pierres de soins, gemmes de mana et eau, Feu intérieur, cris et postures.",
 as_2: "En combat, elle montre ce qui compte à ce moment. Au repos, seulement ce qui manque, touche à sa fin ou s'épuise, avec un liseré orange et une icône assombrie. Jamais elle ne vous dit quel sort lancer, jamais un son. Une étincelle sur votre barre de ressource suit le tic d'énergie de 2 secondes, ou la règle des 5 secondes sur votre mana. Un druide en ours ou en félin garde son mana sous les yeux sur une troisième barre, et l'humeur du familier d'un chasseur se place près de son cadre, en orange quand il veut manger. Tout se règle sous Cadres d'unités, Assistant de classe, activé par défaut, et la rangée reste à la place de votre cadre si un autre addon de cadres (ElvUI...) est installé.",
 it_p: "Un druide farouche peut aussi choisir le jeu hybride : un seul équipement pour les deux formes, le félin seul et l'ours en foule ou en donjon. Les comparaisons pèsent alors la moitié de chacun. C'est un choix sous Ce que vous jouez, et ceux qui ne le choisissent pas ne voient jamais de troisième ligne.",
 fr_p: "Un monstre qui ne combat personne des vôtres, pris par un autre joueur, reste gris : les couleurs de menace ne servent que pour vos combats et ceux de votre groupe.",
 de_h2: "Peut-il trouver ce qui se vend sous le prix d'un marchand ?",
 de_1: "Oui, avec l'onglet Bonnes affaires. Ajoutez un objet en le déposant depuis vos sacs sur sa case, avec un Maj+clic, ou avec Ajouter aux bonnes affaires dans Vendre et Acheter. Tout chercher montre, pour chacun, combien se vendent sous le prix du marchand, ce qu'ils coûtent, ce que le marchand rend et votre gain.",
 de_2: "L'achat est surveillé. Seul ce qui est sous le prix du marchand est proposé, jamais vos propres enchères. Tout acheter vérifie d'abord le prix final du jeu et n'achète rien s'il a bougé, même d'un cuivre ; puis il vous demande, avec le coût, ce que rend le marchand et le gain. Chez un marchand, un bouton au-dessus de sa fenêtre revend ce que vous avez acheté ainsi, et rien d'autre dans vos sacs.",
 de_3: "Un petit guide Pour commencer explique les deux façons de gagner de l'or à l'hôtel des ventes : revendre à un marchand, sans risque, et remettre un objet en vente plus cher, qui est un pari. Les risques de chacune y sont dits.",
 ge_h2: "Peut-il trouver la meilleure pièce d'équipement à acheter pour mon personnage ?",
 ge_1: "Oui, avec l'onglet Équipement. Il lit tout l'hôtel des ventes d'un coup, ce que le jeu permet toutes les 15 minutes, et montre la fiche de votre personnage avec, pour chaque emplacement, la pièce qui vaut l'achat : le meilleur rapport qualité prix ou le plus gros gain, à vous de choisir, pour ce que vous jouez (le même choix que les infobulles de Wanderer). Un emplacement montre le gain sur son icône et le prix dessous, ou dit pourquoi il n'en a pas.",
 ge_2: "Cliquez sur un emplacement pour voir la pièce, ce qu'elle remplace, ce qu'elle coûte une fois l'ancienne reprise par un marchand, et les autres choix. Le pointeur sur une pièce en habille votre personnage. Vous pouvez vous limiter à ce que votre or permet de payer, ou fixer un prix plafond. Une pièce à variante (de l'Ours, de l'Aigle...) est nommée avec elle et a son propre prix. Les résultats restent après la fermeture de la fenêtre ou un rechargement.",
 ge_3: "WoW Forever interdit aux addons d'acheter à l'hôtel des ventes : Acheter ouvre donc cette pièce précise dans la fenêtre du jeu, où vous l'achetez vous-même.",
 se_p: "La vente dit aussi combien d'autres vendeurs sont au prix le plus bas. Quand assez de prix se tiennent au-dessus d'un prix le plus bas tenu par un ou deux vendeurs seuls, souvent un appât pour vous faire vendre moins cher, le prix conseillé l'écarte et prend le suivant.",
 faq_q: "Wanderer Auction peut-il acheter une pièce d'équipement à ma place ?",
 faq_a: "Non. WoW Forever interdit aux addons d'acheter à l'hôtel des ventes. Dans l'onglet Équipement, Acheter ouvre cette pièce précise dans la fenêtre du jeu, et vous l'y achetez.",
 bk_h2: "Quels objets acceptent mon kit d'armure ou ma pierre d'affûtage ?",
 bk_p: "Quand vous visez avec un objet prévu pour certaines pièces seulement, un kit d'armure, une pierre d'affûtage, un parchemin d'enchantement, les objets de vos sacs qui l'acceptent ressortent et les autres se grisent. Tout revient quand vous annulez. C'est le jugement du jeu qui décide : une pièce qui le refuserait n'est jamais éclairée. Il faut un Wanderer à jour.",
 ok_h2: "Puis-je poser un kit d'armure ou une pierre sur une pièce depuis la fiche ?",
 ok_p: "Oui. Sur la fiche du personnage, quand vous visez avec un kit d'armure, une pierre ou un parchemin, les pièces qui l'acceptent ressortent et les autres se grisent. Un clic sur une pièce y pose l'objet, comme sur la fiche du jeu. Tant qu'un objet est visé, un clic ou un glisser n'enlève jamais une pièce par erreur, en combat non plus.",
 mw_p: "Dans l'Atlas, faites glisser une étape le long de l'itinéraire pour changer sa place, une marque dorée montrant où elle ira. L'étape que vous suivez reste suivie."
},
de: {
 as_h2: "Können die Zauber und Stärkungen meiner Klasse unter meinem Rahmen erscheinen?",
 as_1: "Ja. Eine Reihe von Symbolen unter deinem Rahmen zeigt die eigenen Zauber deiner Klasse mit Abklingzeit und Aufladungen, wie auf deinen Aktionsleisten: Gifte und Zerhäckseln, Totems, Siegel und Auren, Rüstungen, Munition, Seelensplitter, Gesundheitssteine, Manasteine und Wasser, Inneres Feuer, Rufe und Haltungen.",
 as_2: "Im Kampf zeigt sie, was dann zählt. In Ruhe zeigt sie nur, was fehlt, endet oder knapp wird, mit orangem Rand und abgedunkeltem Symbol. Sie sagt dir nie, welchen Zauber du wirken sollst, und macht nie ein Geräusch. Ein Funke auf deiner Ressourcenleiste folgt dem Energietick von 2 Sekunden oder der 5-Sekunden-Regel deines Manas. Ein Druide in Bären- oder Katzengestalt behält sein Mana auf einer dritten Leiste im Blick, und die Stimmung des Begleiters eines Jägers steht neben seinem Rahmen, orange, wenn er Futter will. Alles liegt unter Einheitenrahmen, Klassenassistent, standardmäßig an, und die Reihe bleibt dort, wo dein Rahmen steht, wenn ein anderes Rahmen-Addon (ElvUI ...) installiert ist.",
 it_p: "Ein wilder Druide kann auch das Hybridspiel wählen: eine Ausrüstung für beide Gestalten, die Katze allein und der Bär in einer Menge oder einem Dungeon. Die Vergleiche gewichten dann je zur Hälfte. Es ist eine Wahl unter Was du spielst, und wer sie nicht trifft, sieht nie eine dritte Zeile.",
 fr_p: "Ein Monster, das gegen niemanden von euch kämpft, weil ein anderer Spieler es genommen hat, bleibt grau: Die Bedrohungsfarben gelten nur für deine Kämpfe und die deiner Gruppe.",
 de_h2: "Kann es finden, was unter dem Preis eines Händlers verkauft wird?",
 de_1: "Ja, mit dem Reiter Schnäppchen. Füge einen Gegenstand hinzu, indem du ihn aus deinen Taschen auf sein Feld ziehst, mit Umschalt+Klick oder mit Zu den Schnäppchen hinzufügen unter Verkaufen und Kaufen. Alle suchen zeigt zu jedem, wie viele unter dem Händlerpreis verkauft werden, was sie kosten, was der Händler zurückgibt und deinen Gewinn.",
 de_2: "Der Kauf ist abgesichert. Angeboten wird nur, was unter dem Händlerpreis liegt, nie deine eigenen Auktionen. Alle kaufen prüft zuerst den Endpreis des Spiels und kauft nichts, wenn er sich bewegt hat, auch nur um ein Kupfer; dann fragt es dich, mit den Kosten, was der Händler gibt und was du gewinnst. Bei einem Händler verkauft ein Knopf über seinem Fenster zurück, was du so gekauft hast, und nichts anderes aus deinen Taschen.",
 de_3: "Eine kurze Anleitung zum Einstieg erklärt die zwei Wege, am Auktionshaus Gold zu machen: an einen Händler zurückverkaufen, was sicher ist, und einen Gegenstand teurer neu einstellen, was eine Wette ist, jeweils mit ihren Risiken.",
 ge_h2: "Kann es das beste Ausrüstungsteil zum Kaufen für meinen Charakter finden?",
 ge_1: "Ja, mit dem Reiter Ausrüstung. Er liest das ganze Auktionshaus auf einmal, was das Spiel alle 15 Minuten erlaubt, und zeigt das Blatt deines Charakters mit dem Teil, das sich für jeden Platz zu kaufen lohnt: das beste Preis-Leistungs-Verhältnis oder der größte Gewinn, deine Wahl, für das, was du spielst (dieselbe Wahl wie bei den Tooltips von Wanderer). Ein Platz zeigt den Gewinn auf seinem Symbol und den Preis darunter oder sagt, warum er keinen hat.",
 ge_2: "Klicke auf einen Platz, um das Teil zu sehen, was es ersetzt, was es kostet, wenn ein Händler das alte zurücknimmt, und die anderen Möglichkeiten. Der Zeiger über einem Teil zieht deinem Charakter dieses an. Du kannst dich auf das beschränken, was dein Gold bezahlen kann, oder eine Preisgrenze setzen. Ein Teil mit Variante (des Bären, des Adlers ...) wird mit ihr benannt und hat seinen eigenen Preis. Die Ergebnisse bleiben nach dem Schließen des Fensters oder einem Neuladen erhalten.",
 ge_3: "WoW Forever erlaubt keinem Addon, am Auktionshaus zu kaufen. Deshalb öffnet Kaufen genau dieses Teil im Fenster des Spiels, wo du es selbst kaufst.",
 se_p: "Beim Verkaufen steht auch, wie viele andere zum niedrigsten Preis verkaufen. Liegen genug Preise über einem niedrigsten, den nur ein oder zwei Verkäufer halten, oft ein Köder, damit du billiger verkaufst, überspringt der empfohlene Preis ihn und nimmt den nächsten.",
 faq_q: "Kann Wanderer Auction ein Ausrüstungsteil für mich kaufen?",
 faq_a: "Nein. WoW Forever erlaubt keinem Addon, am Auktionshaus zu kaufen. Im Reiter Ausrüstung öffnet Kaufen genau dieses Teil im Fenster des Spiels, und du kaufst es dort.",
 bk_h2: "Welche Gegenstände nehmen mein Rüstungsset oder meinen Wetzstein an?",
 bk_p: "Zielst du mit einem Gegenstand, der nur für bestimmte Teile gedacht ist, einem Rüstungsset, einem Wetzstein, einer Verzauberungsrolle, treten die Gegenstände in deinen Taschen hervor, die ihn annehmen, und die anderen werden ausgegraut. Alles kommt zurück, wenn du abbrichst. Es entscheidet das Urteil des Spiels, ein Teil, das ihn ablehnen würde, wird nie hervorgehoben. Dafür braucht es ein aktuelles Wanderer.",
 ok_h2: "Kann ich vom Charakterblatt aus ein Rüstungsset oder einen Stein auf ein Teil setzen?",
 ok_p: "Ja. Zielst du auf dem Charakterblatt mit einem Rüstungsset, einem Stein oder einer Rolle, treten die Teile hervor, die ihn annehmen, und die anderen werden ausgegraut. Ein Klick auf ein Teil bringt den Gegenstand darauf an, wie auf dem Blatt des Spiels. Solange ein Gegenstand gezielt wird, nimmt ein Klick oder Ziehen nie versehentlich ein Teil ab, auch im Kampf nicht.",
 mw_p: "Ziehe im Atlas einen Schritt entlang der Route, um seinen Platz zu ändern, eine goldene Markierung zeigt, wohin er kommt. Der Schritt, dem du folgst, bleibt der gefolgte."
},
es: {
 as_h2: "¿Pueden los hechizos y beneficios de mi clase aparecer bajo mi marco?",
 as_1: "Sí. Una fila de iconos bajo tu marco muestra los hechizos propios de tu clase con su cuenta atrás y sus cargas, como en tus barras de acción: venenos y mejoras del pícaro, tótems, sellos y auras, armaduras, munición, fragmentos de alma, piedras de salud, gemas de maná y agua, Fuego interior, gritos y posturas.",
 as_2: "En combate muestra lo que importa en ese momento. En reposo muestra solo lo que falta, está a punto de acabar o se agota, con un borde naranja y un icono atenuado. Nunca te dice qué hechizo lanzar y nunca hace ruido. Una chispa en tu barra de recurso sigue el pulso de energía de 2 segundos, o la regla de los 5 segundos de tu maná. Un druida en forma de oso o de gato mantiene su maná a la vista en una tercera barra, y el ánimo de la mascota de un cazador se ve junto a su marco, en naranja cuando quiere comer. Todo está en Marcos de unidad, Asistente de clase, activado por defecto, y la fila se queda donde está tu marco si hay otro addon de marcos (ElvUI...) instalado.",
 it_p: "Un druida feral también puede elegir el juego híbrido: un solo equipo para las dos formas, el gato solo y el oso en una multitud o una mazmorra. Las comparaciones pesan entonces la mitad de cada uno. Es una opción en Lo que juegas, y quien no la elige nunca ve una tercera línea.",
 fr_p: "Un monstruo que no lucha contra nadie de los tuyos, porque lo tiene otro jugador, se queda gris: los colores de amenaza son solo para tus combates y los de tu grupo.",
 de_h2: "¿Puede encontrar lo que se vende por debajo del precio de un mercader?",
 de_1: "Sí, con la pestaña Gangas. Añade un objeto soltándolo desde tus bolsas sobre su casilla, con Mayús+clic, o con Añadir a las gangas en Vender y Comprar. Buscarlo todo muestra, para cada uno, cuántos se venden por debajo del precio del mercader, lo que cuestan, lo que devuelve el mercader y tu ganancia.",
 de_2: "La compra está vigilada. Solo se ofrece lo que está por debajo del precio del mercader, nunca tus propias subastas. Comprar todo comprueba primero el precio final del juego y no compra nada si se ha movido, aunque sea un cobre; después te pregunta, con el coste, lo que da el mercader y la ganancia. En un mercader, un botón sobre su ventana revende lo que compraste así, y nada más de tus bolsas.",
 de_3: "Una guía breve, Para empezar, cuenta las dos formas de ganar oro en la casa de subastas, revender a un mercader, que es seguro, y volver a poner un objeto más caro, que es una apuesta, con los riesgos de cada una.",
 ge_h2: "¿Puede encontrar la mejor pieza de equipo para comprar para mi personaje?",
 ge_1: "Sí, con la pestaña Equipo. Lee toda la casa de subastas de una vez, lo que el juego permite cada 15 minutos, y muestra la hoja de tu personaje con, para cada lugar, la pieza que vale la pena comprar: la mejor relación calidad precio o la mayor mejora, tú eliges, para lo que juegas (la misma elección que en las descripciones de Wanderer). Un lugar muestra la mejora en su icono y el precio debajo, o dice por qué no tiene.",
 ge_2: "Haz clic en un lugar para ver la pieza, lo que sustituye, lo que cuesta una vez que un mercader recompra la antigua, y las otras opciones. El puntero sobre una pieza se la pone a tu personaje. Puedes limitarte a lo que pagas con el oro que llevas, o fijar un precio máximo. Una pieza con variante (del Oso, del Águila...) se nombra con ella y tiene su propio precio. Los resultados se quedan al cerrar la ventana o recargar.",
 ge_3: "WoW Forever no deja que ningún addon compre en la casa de subastas, así que Comprar abre esa misma pieza en la ventana del juego, donde la compras tú.",
 se_p: "Vender también dice cuántos otros venden al precio más bajo. Cuando hay suficientes precios por encima de un precio más bajo que mantienen solo uno o dos vendedores, a menudo un cebo para que vendas más barato, el precio aconsejado lo salta y toma el siguiente.",
 faq_q: "¿Puede Wanderer Auction comprarme una pieza de equipo?",
 faq_a: "No. WoW Forever no deja que ningún addon compre en la casa de subastas. En la pestaña Equipo, Comprar abre esa misma pieza en la ventana del juego, y la compras allí.",
 bk_h2: "¿Qué objetos admiten mi kit de armadura o mi piedra de afilar?",
 bk_p: "Mientras apuntas con un objeto pensado solo para algunas piezas, un kit de armadura, una piedra de afilar, un pergamino de encantamiento, los objetos de tus bolsas que lo admiten destacan y los demás se atenúan. Todo vuelve al cancelar. Decide el criterio del propio juego: una pieza que lo rechazaría nunca se ilumina. Hace falta un Wanderer al día.",
 ok_h2: "¿Puedo poner un kit de armadura o una piedra en una pieza desde la hoja?",
 ok_p: "Sí. En la hoja del personaje, mientras apuntas con un kit de armadura, una piedra o un pergamino, las piezas que lo admiten destacan y las demás se atenúan. Un clic en una pieza le pone el objeto, como en la hoja del juego. Mientras se apunta un objeto, un clic o un arrastre nunca quita una pieza por error, tampoco en combate.",
 mw_p: "En el Atlas, arrastra una etapa a lo largo de la ruta para cambiar su lugar, y una marca dorada muestra adónde irá. La etapa que sigues sigue siendo la seguida."
},
it: {
 as_h2: "Gli incantesimi e i potenziamenti della mia classe possono comparire sotto il mio riquadro?",
 as_1: "Sì. Una fila di icone sotto il tuo riquadro mostra gli incantesimi propri della tua classe con il conto alla rovescia e le cariche, come sulle tue barre delle azioni: veleni e potenziamenti del ladro, totem, sigilli e aure, armature, munizioni, frammenti d'anima, pietre della salute, gemme di mana e acqua, Fuoco interiore, grida e posture.",
 as_2: "In combattimento mostra ciò che conta in quel momento. A riposo mostra solo ciò che manca, sta finendo o si esaurisce, con un bordo arancione e un'icona attenuata. Non ti dice mai quale incantesimo lanciare e non fa mai rumore. Una scintilla sulla tua barra della risorsa segue il tick di energia di 2 secondi, o la regola dei 5 secondi del tuo mana. Un druido in forma di orso o di gatto tiene il mana in vista su una terza barra, e l'umore del compagno di un cacciatore sta accanto al suo riquadro, arancione quando vuole mangiare. Tutto si trova sotto Riquadri delle unità, Assistente di classe, attivo per impostazione predefinita, e la fila resta dove sta il tuo riquadro se è installato un altro addon di riquadri (ElvUI...).",
 it_p: "Un druido selvatico può anche scegliere il gioco ibrido: un solo equipaggiamento per le due forme, il gatto da solo e l'orso in una folla o in un dungeon. I confronti pesano allora la metà di ciascuno. È una scelta sotto Cosa giochi, e chi non la sceglie non vede mai una terza riga.",
 fr_p: "Un mostro che non combatte nessuno dei tuoi, perché preso da un altro giocatore, resta grigio: i colori della minaccia valgono solo per i tuoi combattimenti e quelli del tuo gruppo.",
 de_h2: "Può trovare ciò che si vende sotto il prezzo di un mercante?",
 de_1: "Sì, con la scheda Occasioni. Aggiungi un oggetto trascinandolo dalle borse sulla sua casella, con Maiusc+clic, o con Aggiungi alle occasioni in Vendi e Compra. Cerca tutto mostra, per ciascuno, quanti si vendono sotto il prezzo del mercante, quanto costano, quanto restituisce il mercante e il tuo guadagno.",
 de_2: "L'acquisto è sorvegliato. Si propone solo ciò che sta sotto il prezzo del mercante, mai le tue aste. Compra tutto controlla prima il prezzo finale del gioco e non compra nulla se si è mosso, anche di un rame; poi ti chiede, con il costo, quanto dà il mercante e il guadagno. Presso un mercante, un pulsante sopra la sua finestra rivende ciò che hai comprato così, e nient'altro delle tue borse.",
 de_3: "Una breve guida, Per iniziare, racconta i due modi di fare oro alla casa d'aste, rivendere a un mercante, che è sicuro, e rimettere un oggetto in vendita più caro, che è una scommessa, con i rischi di ciascuno.",
 ge_h2: "Può trovare il miglior pezzo di equipaggiamento da comprare per il mio personaggio?",
 ge_1: "Sì, con la scheda Equipaggiamento. Legge tutta la casa d'aste in una volta, cosa che il gioco permette ogni 15 minuti, e mostra la scheda del tuo personaggio con, per ogni posto, il pezzo che vale la pena comprare: il miglior rapporto qualità prezzo o il guadagno maggiore, scegli tu, per ciò che giochi (la stessa scelta dei suggerimenti di Wanderer). Un posto mostra il guadagno sulla sua icona e il prezzo sotto, o dice perché non ne ha.",
 ge_2: "Fai clic su un posto per vedere il pezzo, ciò che sostituisce, quanto costa una volta che un mercante riprende il vecchio, e le altre scelte. Il puntatore su un pezzo lo fa indossare al tuo personaggio. Puoi limitarti a ciò che paghi con l'oro che porti, o fissare un prezzo massimo. Un pezzo con variante (dell'Orso, dell'Aquila...) è nominato con essa e ha il suo prezzo. I risultati restano dopo la chiusura della finestra o un ricaricamento.",
 ge_3: "WoW Forever non lascia comprare a nessun addon alla casa d'aste, quindi Compra apre proprio quel pezzo nella finestra del gioco, dove lo compri tu.",
 se_p: "La vendita dice anche quanti altri vendono al prezzo più basso. Quando abbastanza prezzi stanno sopra un prezzo più basso tenuto da uno o due venditori soli, spesso un'esca per farti vendere a meno, il prezzo consigliato lo salta e prende il successivo.",
 faq_q: "Wanderer Auction può comprare per me un pezzo di equipaggiamento?",
 faq_a: "No. WoW Forever non lascia comprare a nessun addon alla casa d'aste. Nella scheda Equipaggiamento, Compra apre proprio quel pezzo nella finestra del gioco, e lo compri lì.",
 bk_h2: "Quali oggetti accettano il mio kit per armatura o la mia pietra per affilare?",
 bk_p: "Mentre miri con un oggetto pensato solo per alcuni pezzi, un kit per armatura, una pietra per affilare, una pergamena di incantamento, gli oggetti delle tue borse che lo accettano risaltano e gli altri si attenuano. Tutto torna quando annulli. Decide il giudizio del gioco stesso: un pezzo che lo rifiuterebbe non si illumina mai. Serve un Wanderer aggiornato.",
 ok_h2: "Posso mettere un kit per armatura o una pietra su un pezzo dalla scheda?",
 ok_p: "Sì. Sulla scheda del personaggio, mentre miri con un kit per armatura, una pietra o una pergamena, i pezzi che lo accettano risaltano e gli altri si attenuano. Un clic su un pezzo vi applica l'oggetto, come sulla scheda del gioco. Finché un oggetto è mirato, un clic o un trascinamento non toglie mai un pezzo per errore, nemmeno in combattimento.",
 mw_p: "Nell'Atlante, trascina una tappa lungo il percorso per cambiarne il posto, un segno dorato mostra dove andrà. La tappa che segui resta quella seguita."
},
'pt-br': {
 as_h2: "As magias e os bônus da minha classe podem aparecer sob o meu quadro?",
 as_1: "Sim. Uma fileira de ícones sob o seu quadro mostra as magias próprias da sua classe, com a contagem regressiva e as cargas, como nas suas barras de ação: venenos e reforços do ladino, totens, selos e auras, armaduras, munição, fragmentos de alma, pedras de vida, gemas de mana e água, Fogo Interior, gritos e posturas.",
 as_2: "No combate, mostra o que importa naquele momento. Em repouso, mostra só o que falta, está acabando ou está no fim, com uma borda laranja e um ícone esmaecido. Nunca diz qual magia lançar e nunca faz som. Uma faísca na sua barra de recurso acompanha o pulso de energia de 2 segundos, ou a regra dos 5 segundos do seu mana. Um druida em forma de urso ou de gato mantém o mana à vista numa terceira barra, e o humor do bicho de um caçador fica ao lado do seu quadro, laranja quando quer comer. Tudo fica em Quadros de unidade, Assistente de classe, ligado por padrão, e a fileira permanece onde está o seu quadro se outro addon de quadros (ElvUI...) estiver instalado.",
 it_p: "Um druida selvagem também pode escolher o jogo híbrido: um só equipamento para as duas formas, o gato sozinho e o urso em multidão ou em masmorra. As comparações pesam então metade de cada um. É uma escolha em O que você joga, e quem não a escolhe nunca vê uma terceira linha.",
 fr_p: "Um monstro que não luta contra ninguém do seu lado, porque outro jogador o pegou, fica cinza: as cores de ameaça valem só para os seus combates e os do seu grupo.",
 de_h2: "Ele acha o que se vende abaixo do preço de um mercador?",
 de_1: "Sim, com a aba Pechinchas. Adicione um item soltando-o das suas bolsas sobre a sua caixa, com Shift+clique, ou com Adicionar às pechinchas em Vender e Comprar. Buscar tudo mostra, para cada um, quantos se vendem abaixo do preço do mercador, quanto custam, quanto o mercador devolve e o seu ganho.",
 de_2: "A compra é vigiada. Só se oferece o que está abaixo do preço do mercador, nunca os seus próprios leilões. Comprar tudo confere antes o preço final do jogo e não compra nada se ele mudou, nem por um cobre; depois pergunta a você, com o custo, o que o mercador dá e o ganho. Num mercador, um botão acima da janela dele revende o que você comprou assim, e nada mais das suas bolsas.",
 de_3: "Um guia curto, Para começar, conta as duas formas de ganhar ouro na casa de leilões, revender a um mercador, que é seguro, e pôr um item de novo mais caro, que é uma aposta, com os riscos de cada uma.",
 ge_h2: "Ele acha a melhor peça de equipamento para comprar para o meu personagem?",
 ge_1: "Sim, com a aba Equipamento. Ele lê a casa de leilões inteira de uma vez, o que o jogo permite a cada 15 minutos, e mostra a ficha do seu personagem com, para cada lugar, a peça que vale a compra: o melhor custo-benefício ou o maior ganho, você escolhe, para o que você joga (a mesma escolha das dicas do Wanderer). Um lugar mostra o ganho no seu ícone e o preço embaixo, ou diz por que não tem.",
 ge_2: "Clique num lugar para ver a peça, o que ela substitui, quanto custa depois que um mercador recompra a antiga, e as outras opções. O ponteiro sobre uma peça veste seu personagem com ela. Você pode ficar no que o ouro que carrega paga, ou fixar um preço máximo. Uma peça com variante (do Urso, da Águia...) é nomeada com ela e tem o seu próprio preço. Os resultados ficam depois de fechar a janela ou recarregar.",
 ge_3: "O WoW Forever não deixa nenhum addon comprar na casa de leilões, então Comprar abre essa mesma peça na janela do jogo, onde você mesmo a compra.",
 se_p: "Vender também diz quantos outros vendem ao menor preço. Quando há preços suficientes acima de um menor preço mantido por só um ou dois vendedores, muitas vezes uma isca para você vender mais barato, o preço aconselhado o pula e pega o seguinte.",
 faq_q: "O Wanderer Auction pode comprar uma peça de equipamento por mim?",
 faq_a: "Não. O WoW Forever não deixa nenhum addon comprar na casa de leilões. Na aba Equipamento, Comprar abre essa mesma peça na janela do jogo, e você a compra lá.",
 bk_h2: "Quais itens aceitam o meu kit de armadura ou a minha pedra de amolar?",
 bk_p: "Enquanto você mira com um item feito só para certas peças, um kit de armadura, uma pedra de amolar, um pergaminho de encantamento, os itens das suas bolsas que o aceitam se destacam e os outros ficam esmaecidos. Tudo volta ao cancelar. Quem decide é o julgamento do próprio jogo: uma peça que o recusaria nunca se acende. É preciso um Wanderer atualizado.",
 ok_h2: "Posso pôr um kit de armadura ou uma pedra numa peça pela ficha?",
 ok_p: "Sim. Na ficha do personagem, enquanto você mira com um kit de armadura, uma pedra ou um pergaminho, as peças que o aceitam se destacam e as outras ficam esmaecidas. Um clique numa peça aplica o item nela, como na ficha do jogo. Enquanto um item é mirado, um clique ou um arrasto nunca tira uma peça por engano, nem em combate.",
 mw_p: "No Atlas, arraste uma etapa ao longo da rota para mudar o lugar dela, e uma marca dourada mostra para onde ela vai. A etapa que você segue continua sendo a seguida."
},
ru: {
 as_h2: "Могут ли заклинания и усиления моего класса показываться под моей рамкой?",
 as_1: "Да. Ряд значков под вашей рамкой показывает собственные заклинания вашего класса с обратным отсчётом и зарядами, как на панелях команд: яды и Мясорубка, тотемы, печати и ауры, доспехи, боеприпасы, осколки души, камни здоровья, самоцветы маны и вода, Внутренний огонь, кличи и стойки.",
 as_2: "В бою она показывает то, что важно именно сейчас. В покое только то, чего не хватает, что подходит к концу или на исходе, с оранжевой каймой и притушенным значком. Она никогда не говорит, какое заклинание применить, и никогда не издаёт звук. Искра на полосе ресурса следует за тиком энергии в 2 секунды или за правилом 5 секунд для маны. Друид в облике медведя или кошки видит свою ману на третьей полосе, а настроение питомца охотника показано рядом с его рамкой, оранжевым, когда он просит еды. Всё это в разделе Рамки персонажей, Помощник класса, по умолчанию включено, и ряд остаётся там, где стоит ваша рамка, если установлен другой аддон рамок (ElvUI...).",
 it_p: "Друид-ферал может также выбрать гибридную игру: одно снаряжение на обе формы, кошка в одиночку и медведь в толпе или в подземелье. Сравнения тогда учитывают каждую наполовину. Это выбор в разделе Во что вы играете, и тот, кто его не делает, никогда не увидит третью строку.",
 fr_p: "Монстр, который ни с кем из ваших не сражается, потому что его взял другой игрок, остаётся серым: цвета угрозы нужны только для ваших боёв и боёв вашей группы.",
 de_h2: "Может ли он найти то, что продаётся дешевле цены торговца?",
 de_1: "Да, на вкладке Выгодные покупки. Добавьте предмет, перетащив его из сумок на его ячейку, через Shift+щелчок или через Добавить в выгодные покупки в разделе Продать и Купить. Искать всё показывает для каждого, сколько лотов продаётся дешевле цены торговца, сколько они стоят, сколько вернёт торговец и вашу выгоду.",
 de_2: "Покупка под присмотром. Предлагается только то, что ниже цены торговца, и никогда ваши собственные лоты. Купить всё сначала проверяет итоговую цену в игре и ничего не покупает, если она изменилась, хотя бы на одну медную монету; затем спрашивает вас, с указанием стоимости, что даст торговец и какова выгода. У торговца одна кнопка над его окном продаёт обратно купленное так и ничего другого из ваших сумок.",
 de_3: "Короткое руководство Начало работы рассказывает о двух способах заработать золото на аукционе: перепродать торговцу, это безопасно, и выставить предмет снова дороже, это ставка, с рисками каждого.",
 ge_h2: "Может ли он найти лучшую часть снаряжения для моего персонажа?",
 ge_1: "Да, на вкладке Снаряжение. Она читает весь аукцион разом, что игра разрешает раз в 15 минут, и показывает лист вашего персонажа, где для каждого места указана вещь, которую стоит купить: лучшее соотношение цены и пользы или наибольшая прибавка, на ваш выбор, для того, во что вы играете (тот же выбор, что и в подсказках Wanderer). Место показывает прибавку на значке и цену под ним или говорит, почему их нет.",
 ge_2: "Щёлкните по месту, чтобы увидеть вещь, что она заменяет, сколько она стоит после того, как торговец выкупит старую, и другие варианты. Указатель над вещью одевает в неё вашего персонажа. Можно ограничиться тем, что вы оплатите имеющимся золотом, или задать потолок цены. Вещь с вариантом (Медведя, Орла...) называется вместе с ним и имеет свою цену. Результаты остаются после закрытия окна или перезагрузки.",
 ge_3: "WoW Forever не позволяет аддонам покупать на аукционе, поэтому Купить открывает именно эту вещь в окне игры, где вы покупаете её сами.",
 se_p: "При продаже также видно, сколько других продаёт по самой низкой цене. Когда достаточно цен стоит выше самой низкой, которую держат один-два продавца, часто это приманка, чтобы вы продали дешевле, рекомендуемая цена обходит её и берёт следующую.",
 faq_q: "Может ли Wanderer Auction купить часть снаряжения за меня?",
 faq_a: "Нет. WoW Forever не позволяет аддонам покупать на аукционе. На вкладке Снаряжение кнопка Купить открывает именно эту вещь в окне игры, и покупаете вы её там.",
 bk_h2: "Какие предметы принимают мой набор для брони или точильный камень?",
 bk_p: "Пока вы целитесь предметом, рассчитанным лишь на некоторые вещи, набором для брони, точильным камнем, свитком зачарования, предметы в ваших сумках, которые его принимают, выделяются, а остальные тускнеют. Всё возвращается, когда вы отменяете. Решает суждение самой игры: вещь, которая его отвергла бы, никогда не подсвечивается. Нужен обновлённый Wanderer.",
 ok_h2: "Можно ли наложить набор для брони или камень на вещь прямо с листа персонажа?",
 ok_p: "Да. На листе персонажа, пока вы целитесь набором для брони, камнем или свитком, вещи, которые его принимают, выделяются, а остальные тускнеют. Щелчок по вещи накладывает на неё предмет, как на листе игры. Пока предмет в прицеле, щелчок или перетаскивание никогда не снимают вещь по ошибке, и в бою тоже.",
 mw_p: "В Атласе перетащите шаг вдоль маршрута, чтобы изменить его место, золотая отметка покажет, куда он встанет. Шаг, за которым вы следуете, остаётся отслеживаемым."
},
ko: {
 as_h2: "내 직업의 주문과 강화 효과를 내 프레임 아래에 표시할 수 있나요?",
 as_1: "네. 프레임 아래의 아이콘 한 줄이 행동 단축바처럼 내 직업의 주문을 재사용 대기시간과 충전 횟수와 함께 보여 줍니다. 독과 난도질, 토템, 문장과 오라, 갑옷, 탄약, 영혼의 조각, 생명석, 마나 보석과 물, 내면의 열정, 외침과 태세가 해당합니다.",
 as_2: "전투 중에는 그때 중요한 것을 보여 줍니다. 평상시에는 없거나, 끝나 가거나, 떨어져 가는 것만 주황색 테두리와 어두워진 아이콘으로 보여 줍니다. 어떤 주문을 쓰라고 알려 주지 않고 소리도 내지 않습니다. 자원 바 위의 불꽃은 2초 에너지 틱, 또는 마나의 5초 규칙을 따릅니다. 곰이나 표범 형상의 드루이드는 세 번째 바에서 마나를 계속 볼 수 있고, 사냥꾼의 소환수 기분은 프레임 옆에 표시되며 먹이를 원하면 주황색이 됩니다. 모두 유닛 프레임, 직업 도우미에 있고 기본으로 켜져 있으며, 다른 프레임 애드온(ElvUI 등)이 있으면 줄은 내 프레임이 있는 자리에 남습니다.",
 it_p: "야성 드루이드는 하이브리드 방식도 고를 수 있습니다. 두 형상에 장비 하나, 혼자일 때는 표범, 군중이나 던전에서는 곰입니다. 비교는 각각 절반씩 반영합니다. 내가 하는 플레이 아래의 선택이며, 고르지 않은 사람은 세 번째 줄을 절대 보지 않습니다.",
 fr_p: "다른 플레이어가 잡아서 내 쪽 누구와도 싸우지 않는 몬스터는 회색으로 남습니다. 위협 색은 내 전투와 내 파티의 전투에만 쓰입니다.",
 de_h2: "상인 가격보다 싸게 팔리는 물건을 찾아 주나요?",
 de_1: "네, 알짜 매물 탭입니다. 가방에서 물건을 칸 위에 놓거나, Shift+클릭하거나, 판매와 구매의 알짜 매물에 추가로 물건을 더합니다. 모두 검색은 각각에 대해 상인 가격보다 싸게 파는 수량, 가격, 상인이 돌려주는 금액, 내 이익을 보여 줍니다.",
 de_2: "구매는 보호됩니다. 상인 가격보다 낮은 것만 제안하며 내 경매는 절대 포함하지 않습니다. 모두 구매는 먼저 게임의 최종 가격을 확인하고, 1코퍼라도 바뀌었으면 아무것도 사지 않습니다. 그다음 비용, 상인이 주는 금액, 이익을 보여 주며 묻습니다. 상인에게서는 창 위의 버튼 하나가 이렇게 산 것만 되팔고 가방의 다른 것은 건드리지 않습니다.",
 de_3: "짧은 시작 안내가 경매장에서 골드를 버는 두 가지 방법을 알려 줍니다. 상인에게 되파는 것은 안전하고, 더 비싸게 다시 올리는 것은 도박이며, 각각의 위험도 함께 설명합니다.",
 ge_h2: "내 캐릭터에게 가장 좋은 장비를 찾아 줄 수 있나요?",
 ge_1: "네, 장비 탭입니다. 경매장 전체를 한 번에 읽으며(게임은 15분마다 허용합니다) 내 캐릭터의 창에 부위마다 살 만한 장비를 보여 줍니다. 가성비가 가장 좋은 것 또는 이득이 가장 큰 것을 내가 고르며, 내가 하는 플레이 기준입니다(Wanderer 툴팁과 같은 선택). 각 부위는 아이콘에 이득을, 아래에 가격을 보여 주거나 없는 이유를 알려 줍니다.",
 ge_2: "부위를 클릭하면 그 장비, 바꾸게 되는 장비, 상인이 기존 장비를 사 간 뒤의 실제 비용, 다른 선택지가 보입니다. 장비 위에 포인터를 올리면 캐릭터가 그것을 입은 모습이 보입니다. 가진 골드로 살 수 있는 것만 보거나 가격 상한을 정할 수 있습니다. 변형이 있는 장비(곰의, 독수리의...)는 변형과 함께 표시되고 가격도 따로 있습니다. 결과는 창을 닫거나 다시 불러와도 남습니다.",
 ge_3: "WoW Forever는 애드온이 경매장에서 구매하는 것을 허용하지 않으므로, 구매는 바로 그 장비를 게임 자체 창에서 열어 주고 거기서 직접 사게 됩니다.",
 se_p: "판매 화면은 최저가로 파는 다른 사람이 몇 명인지도 알려 줍니다. 한두 명만 쥐고 있는 최저가 위로 가격이 충분히 있으면, 흔히 더 싸게 팔게 만드는 미끼이므로 권장 가격은 그것을 건너뛰고 다음 가격을 택합니다.",
 faq_q: "Wanderer Auction이 장비를 대신 사 줄 수 있나요?",
 faq_a: "아니요. WoW Forever는 애드온이 경매장에서 구매하는 것을 허용하지 않습니다. 장비 탭의 구매는 바로 그 장비를 게임 자체 창에서 열어 주며, 거기서 직접 구매합니다.",
 bk_h2: "내 방어구 키트나 숫돌을 쓸 수 있는 아이템은 어느 것인가요?",
 bk_p: "방어구 키트, 숫돌, 마법부여 두루마리처럼 일부 장비에만 쓰는 아이템을 조준하는 동안, 그것을 받는 가방 속 아이템은 돋보이고 나머지는 흐려집니다. 취소하면 모두 돌아옵니다. 판단은 게임 자체가 하므로, 거부할 장비는 절대 밝아지지 않습니다. 최신 Wanderer가 필요합니다.",
 ok_h2: "캐릭터 창에서 방어구 키트나 숫돌을 장비에 바로 쓸 수 있나요?",
 ok_p: "네. 캐릭터 창에서 방어구 키트, 숫돌, 두루마리를 조준하는 동안 그것을 받는 장비는 돋보이고 나머지는 흐려집니다. 장비를 클릭하면 게임 자체 창처럼 아이템이 적용됩니다. 아이템을 조준하는 동안에는 클릭이나 드래그로 실수로 장비가 벗겨지는 일이 전투 중에도 없습니다.",
 mw_p: "지도책에서 경로를 따라 단계를 끌어 위치를 바꿀 수 있고, 금색 표시가 갈 자리를 보여 줍니다. 따라가던 단계는 계속 따라가는 상태로 남습니다."
},
'zh-cn': {
 as_h2: "我职业的法术和增益可以显示在我的头像框下面吗？",
 as_1: "可以。头像框下的一排图标会像动作条一样，显示你职业自己的法术，带冷却倒计时和层数：毒药与切割，图腾，圣印与光环，护甲，弹药，灵魂碎片，治疗石，法力宝石与饮水，心灵之火，战吼与姿态。",
 as_2: "战斗中，它显示当下重要的东西。平时，它只显示缺少的、快结束的或快用完的，用橙色边框和变暗的图标表示。它从不告诉你该施放哪个法术，也从不发出声音。能量条上的火花跟随 2 秒的能量跳动，或法力的 5 秒规则。熊形态或猎豹形态的德鲁伊会在第三条上一直看到自己的法力，猎人宠物的情绪显示在它的框旁边，想吃东西时是橙色。这一切都在单位框、职业助手下，默认开启；如果安装了其他单位框插件（ElvUI 等），这一排会留在你的头像框所在的位置。",
 it_p: "野性德鲁伊还可以选择混合玩法：两种形态共用一套装备，单独时按猎豹，人多或在副本时按熊。比较时两者各占一半。这是「你玩什么」下的一个选项，不选的人永远不会看到第三行。",
 fr_p: "被其他玩家拿走、没有和你这边任何人战斗的怪物保持灰色：仇恨颜色只用于你自己和你队伍的战斗。",
 de_h2: "它能找到比商人收购价更便宜的东西吗？",
 de_1: "能，用「划算好货」标签页。把物品从背包拖到它的格子上，或按住 Shift 点击，或在「出售与购买」里选「加入划算好货」。「全部搜索」会为每一件显示有多少低于商人价在出售、价格多少、商人会给多少，以及你的收益。",
 de_2: "购买有保护。只提供低于商人价的东西，绝不包括你自己的拍卖。「全部购买」会先核对游戏的最终价格，价格哪怕变了一铜币也什么都不买；然后连同费用、商人给的钱和收益一起问你。在商人处，他窗口上方的一个按钮只卖回这样买到的东西，背包里的其他东西不动。",
 de_3: "一份简短的「入门」指南讲了在拍卖行赚金币的两种方法：卖回给商人，很稳妥；以更高价重新上架，是一场赌博；并说明各自的风险。",
 ge_h2: "它能为我的角色找到最值得买的装备吗？",
 ge_1: "能，用「装备」标签页。它一次读取整个拍卖行（游戏允许每 15 分钟一次），并在你的角色面板上，为每个部位显示值得买的那一件：性价比最高，或提升最大，由你选择，按你所玩的方向（与 Wanderer 提示框相同的选择）。每个部位在图标上显示提升，下方显示价格，没有时会说明原因。",
 ge_2: "点击一个部位，可以看到那件装备、它替换的东西、商人收回旧装备后的实际花费，以及其他选择。指针移到一件装备上，你的角色就会穿上它。你可以只看自己带的金币付得起的，或设置价格上限。带后缀的装备（熊之、鹰之……）会连同后缀命名，并有自己的价格。关闭窗口或重新载入后，结果仍会保留。",
 ge_3: "WoW Forever 不允许插件在拍卖行购买，所以「购买」会在游戏自己的窗口中打开这件装备，由你自己在那里购买。",
 se_p: "出售界面还会说明有多少人以最低价出售。当最低价只由一两个卖家持有，而其上有足够多的价格时（这常常是诱你压价的诱饵），建议价格会跳过它，取下一个。",
 faq_q: "Wanderer Auction 能替我买装备吗？",
 faq_a: "不能。WoW Forever 不允许插件在拍卖行购买。在「装备」标签页中，「购买」会在游戏自己的窗口里打开这件装备，由你在那里购买。",
 bk_h2: "哪些物品能用我的护甲片或磨刀石？",
 bk_p: "当你用只适用于部分装备的物品（护甲片、磨刀石、附魔卷轴）瞄准时，背包中能使用它的物品会突出显示，其他的变灰。取消后一切恢复。由游戏自己判断，会拒绝它的装备永远不会被点亮。需要保持最新的 Wanderer。",
 ok_h2: "我能在角色面板上直接把护甲片或磨刀石用在装备上吗？",
 ok_p: "可以。在角色面板上，当你用护甲片、磨刀石或卷轴瞄准时，能使用它的装备会突出显示，其他的变灰。点击一件装备就会把物品用在它上面，和游戏自己的面板一样。瞄准物品期间，点击或拖动绝不会误把装备脱下，战斗中也一样。",
 mw_p: "在图集中，沿路线拖动一个步骤即可改变它的位置，金色标记会显示它将去的位置。你正在跟随的步骤仍然是被跟随的。"
},
'zh-tw': {
 as_h2: "我職業的法術和增益可以顯示在我的頭像框下面嗎？",
 as_1: "可以。頭像框下的一排圖示會像快捷列一樣，顯示你職業自己的法術，附冷卻倒數和層數：毒藥與切割，圖騰，聖印與光環，護甲，彈藥，靈魂碎片，治療石，法力寶石與飲水，心靈之火，戰吼與姿態。",
 as_2: "戰鬥中，它顯示當下重要的東西。平時，它只顯示缺少的、快結束的或快用完的，用橙色邊框和變暗的圖示表示。它從不告訴你該施放哪個法術，也從不發出聲音。能量條上的火花跟隨 2 秒的能量跳動，或法力的 5 秒規則。熊形態或獵豹形態的德魯伊會在第三條上一直看到自己的法力，獵人寵物的情緒顯示在它的框旁邊，想吃東西時是橙色。這一切都在單位框、職業助手下，預設開啟；如果安裝了其他單位框插件（ElvUI 等），這一排會留在你的頭像框所在的位置。",
 it_p: "野性德魯伊還可以選擇混合玩法：兩種形態共用一套裝備，單獨時按獵豹，人多或在副本時按熊。比較時兩者各占一半。這是「你玩什麼」下的一個選項，不選的人永遠不會看到第三行。",
 fr_p: "被其他玩家拿走、沒有和你這邊任何人戰鬥的怪物保持灰色：仇恨顏色只用於你自己和你隊伍的戰鬥。",
 de_h2: "它能找到比商人收購價更便宜的東西嗎？",
 de_1: "能，用「划算好貨」分頁。把物品從背包拖到它的格子上，或按住 Shift 點擊，或在「出售與購買」裡選「加入划算好貨」。「全部搜尋」會為每一件顯示有多少低於商人價在出售、價格多少、商人會給多少，以及你的收益。",
 de_2: "購買有保護。只提供低於商人價的東西，絕不包括你自己的拍賣。「全部購買」會先核對遊戲的最終價格，價格哪怕變了一銅幣也什麼都不買；然後連同費用、商人給的錢和收益一起問你。在商人處，他視窗上方的一個按鈕只賣回這樣買到的東西，背包裡的其他東西不動。",
 de_3: "一份簡短的「入門」指南講了在拍賣行賺金幣的兩種方法：賣回給商人，很穩妥；以更高價重新上架，是一場賭博；並說明各自的風險。",
 ge_h2: "它能為我的角色找到最值得買的裝備嗎？",
 ge_1: "能，用「裝備」分頁。它一次讀取整個拍賣行（遊戲允許每 15 分鐘一次），並在你的角色面板上，為每個部位顯示值得買的那一件：性價比最高，或提升最大，由你選擇，依你所玩的方向（與 Wanderer 提示框相同的選擇）。每個部位在圖示上顯示提升，下方顯示價格，沒有時會說明原因。",
 ge_2: "點擊一個部位，可以看到那件裝備、它替換的東西、商人收回舊裝備後的實際花費，以及其他選擇。指標移到一件裝備上，你的角色就會穿上它。你可以只看自己帶的金幣付得起的，或設定價格上限。帶後綴的裝備（熊之、鷹之……）會連同後綴命名，並有自己的價格。關閉視窗或重新載入後，結果仍會保留。",
 ge_3: "WoW Forever 不允許插件在拍賣行購買，所以「購買」會在遊戲自己的視窗中開啟這件裝備，由你自己在那裡購買。",
 se_p: "出售介面還會說明有多少人以最低價出售。當最低價只由一兩個賣家持有，而其上有足夠多的價格時（這常常是誘你壓價的誘餌），建議價格會跳過它，取下一個。",
 faq_q: "Wanderer Auction 能替我買裝備嗎？",
 faq_a: "不能。WoW Forever 不允許插件在拍賣行購買。在「裝備」分頁中，「購買」會在遊戲自己的視窗裡開啟這件裝備，由你在那裡購買。",
 bk_h2: "哪些物品能用我的護甲片或磨刀石？",
 bk_p: "當你用只適用於部分裝備的物品（護甲片、磨刀石、附魔卷軸）瞄準時，背包中能使用它的物品會突出顯示，其他的變灰。取消後一切恢復。由遊戲自己判斷，會拒絕它的裝備永遠不會被點亮。需要保持最新的 Wanderer。",
 ok_h2: "我能在角色面板上直接把護甲片或磨刀石用在裝備上嗎？",
 ok_p: "可以。在角色面板上，當你用護甲片、磨刀石或卷軸瞄準時，能使用它的裝備會突出顯示，其他的變灰。點擊一件裝備就會把物品用在它上面，和遊戲自己的面板一樣。瞄準物品期間，點擊或拖曳絕不會誤把裝備脫下，戰鬥中也一樣。",
 mw_p: "在圖集中，沿路線拖曳一個步驟即可改變它的位置，金色標記會顯示它將去的位置。你正在跟隨的步驟仍然是被跟隨的。"
}
};

const dir = path.join(__dirname, 'content');
const add = (arr, after, item) => {
  if (arr.some(x => x.id === item.id)) return false;
  const i = arr.findIndex(x => x.id === after);
  arr.splice(i < 0 ? arr.length : i + 1, 0, item);
  return true;
};
const para = (sec, text) => { if (!sec.paragraphs.includes(text)) sec.paragraphs.push(text); };
for (const lang of Object.keys(T)) {
  const t = T[lang];
  const f1 = path.join(dir, lang + '.json');
  const home = JSON.parse(fs.readFileSync(f1, 'utf8'));
  add(home.sections, 'frames', { id: 'assistant', h2: t.as_h2, paragraphs: [t.as_1, t.as_2] });
  para(home.sections.find(s => s.id === 'items'), t.it_p);
  para(home.sections.find(s => s.id === 'frames'), t.fr_p);
  fs.writeFileSync(f1, JSON.stringify(home, null, 2) + '\n');
  const f2 = path.join(dir, 'extensions', lang + '.json');
  const ext = JSON.parse(fs.readFileSync(f2, 'utf8'));
  const P = ext.pages;
  add(P.auction.sections, 'buy', { id: 'deals', h2: t.de_h2, paragraphs: [t.de_1, t.de_2, t.de_3] });
  add(P.auction.sections, 'deals', { id: 'gear', h2: t.ge_h2, paragraphs: [t.ge_1, t.ge_2, t.ge_3] });
  para(P.auction.sections.find(s => s.id === 'sell'), t.se_p);
  if (!P.auction.faq.some(f => f.q === t.faq_q)) P.auction.faq.splice(2, 0, { q: t.faq_q, a: t.faq_a });
  add(P.bags.sections, 'merchant', { id: 'kit', h2: t.bk_h2, paragraphs: [t.bk_p] });
  add(P.outfits.sections, 'sheet', { id: 'kit', h2: t.ok_h2, paragraphs: [t.ok_p] });
  para(P.maps.sections.find(s => s.id === 'way'), t.mw_p);
  fs.writeFileSync(f2, JSON.stringify(ext, null, 2) + '\n');
}
console.log('ok');

# Fiche des boutiques, français

Le texte collé dans les tableaux de bord des boutiques. Sur addons.mozilla.org, il remplit la version Français de la fiche. Le Chrome Web Store ne propose une fiche en français qu’une fois l’extension traduite (dossier `src/_locales/`) : d’ici là, sa fiche est en anglais seulement. La description et les notes de version sont en texte brut, car le Chrome Web Store n’affiche aucune mise en forme. Elles ne citent aucun site ni aucune marque : le Chrome Web Store considère leurs listes comme du référencement abusif.

## Nom

Tacet

## Résumé

Masque les murs de consentement, les fenêtres de cookies et le blocage du défilement, sans cliquer sur Accepter ni Refuser.

## Description

Tacet masque les murs de consentement, les fenêtres de cookies et le blocage du défilement qu’ils laissent sur la page, pour que vous puissiez lire. Il ne clique jamais sur Accepter ni sur Refuser : l’outil de consentement du site reste sans réponse, et les traceurs qui attendent votre accord ne l’obtiennent jamais. Son nom est le mot qu’une partition utilise pour dire à un instrument de se taire.

Ce qu’il retire. La fenêtre qui vous demande d’accepter, où qu’elle se trouve sur la page. Le voile sombre ou flou tendu sur la page. Le blocage du défilement qui empêche la page de bouger : Tacet le lève et vous ramène là où vous lisiez. Le flou ou la désactivation que certains sites imposent à l’article tant que vous n’avez pas répondu. Tacet masque aussi les fenêtres de lettre d’information, de notifications et d’anti-bloqueur de publicité qui s’ouvrent sans que vous l’ayez demandé.

Comment il les trouve. Tacet reconnaît les outils de consentement les plus répandus et masque leurs fenêtres au moment où elles sont ajoutées à la page, le plus souvent avant qu’elles n’apparaissent à l’écran. Il repère les autres murs à leur forme, à leur place sur la page et à leurs mots, en français, en anglais, en allemand, en espagnol et en italien. Il n’a besoin d’aucune liste de filtres.

Ce qu’il laisse en place. Ce que vous ouvrez vous-même : un formulaire de connexion, un menu, une visionneuse de photos. Quand vous cliquez sur le lien de réglage des cookies d’un site, sa propre fenêtre revient pour que vous y répondiez comme vous l’entendez. Les vérifications anti-robots, comme les CAPTCHA, restent en place.

Vous gardez la main. Le menu de Tacet liste ce qu’il a masqué sur la page et pourquoi. De là, vous pouvez masquer ce qui reste avec Zap now, rétablir la page avec Undo on this page, activer ou désactiver Tacet pour un site, ou laisser en place les bandeaux de cookies qui ne bloquent pas la page. Vous choisissez aussi où il s’exécute : seulement sur les sites choisis, sur tous les sites, ou sur aucun. Une fois installé, il s’exécute sur une première liste de sites d’information et de médias et sur les sites que vous activez, et laisse les autres intacts jusqu’à ce que vous choisissiez tous les sites. Son menu liste les sites choisis, et chacun peut être désactivé.

Tacet retire les murs de consentement ; il ne contourne pas les murs payants : les articles réservés aux abonnés le restent.

Confidentialité. Tacet n’a ni serveur, ni statistiques, ni compte, et n’envoie rien nulle part. Il a besoin d’accéder aux sites que vous visitez pour y trouver les murs, et du stockage pour conserver vos réglages sur votre appareil. Politique de confidentialité : https://sebastienguillon.github.io/tacet/fr/confidentialite.html

Tacet est un logiciel libre sous licence MIT : https://github.com/sebastienguillon/tacet. Son menu est en anglais pour l’instant ; son site est en français et en anglais : https://sebastienguillon.github.io/tacet/fr/

Tacet est un projet indépendant, sans lien avec les sites ni les outils de consentement qu’il traite.

## Captures d’écran

Téléversez, dans cet ordre, les images 1280x800 de `store/screenshots/` (`pnpm screenshots fr` les recrée depuis la page de démonstration du site, un journal inventé avec un mur de consentement inventé). Le menu de Tacet y apparaît en anglais, comme dans l’extension.

1. `fr-1-wall-1280x800.jpg` : la page telle qu’un navigateur sans Tacet l’affiche.
2. `fr-2-tacet-1280x800.jpg` : la même page avec Tacet, et son menu qui liste ce qu’il a fait.

## Chrome Web Store : pratiques de confidentialité

Ces champs se remplissent séparément dans le Chrome Developer Dashboard, sous Privacy practices. Ils ne sont fournis ni par le ZIP de l’extension ni par la description publique. Collez chaque paragraphe dans le champ correspondant, puis cliquez sur Save Draft avant de soumettre la version. Voir [le guide des champs de confidentialité de Chrome](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy).

### Objectif unique

Tacet a un seul objectif : retirer les murs de consentement et les autres fenêtres bloquantes qui couvrent les pages web, avec leurs voiles et le blocage du défilement qu’ils laissent, pour que la page puisse être lue, sans répondre à la fenêtre de consentement.

### Justification de storage

Tacet utilise le stockage pour retenir, sur l’appareil de l’utilisateur, là où il s’exécute (les sites choisis, tous les sites ou aucun), les sites où celui-ci l’a activé ou désactivé, le fait qu’il masque ou non les bandeaux de cookies qui ne bloquent pas la page, et l’activation ou non de son journal de débogage. Rien de ce qui est stocké n’est envoyé nulle part ; Tacet ne fait aucune requête réseau.

### Justification de l’accès aux sites

Le script de contenu de Tacet s’exécute sur toutes les pages http et https, car les murs de consentement et les fenêtres bloquantes peuvent apparaître sur n’importe quel site, dès le début du chargement. Il lit la mise en page, le texte visible et les noms des éléments uniquement pour reconnaître un mur, puis masque ce mur et lève le blocage du défilement qu’il a laissé, dans la page. Il ne lit ni les saisies des formulaires, ni les cookies, ni l’historique, et n’envoie aucune donnée de page nulle part.

### Code distant

Sélectionnez « No, I am not using remote code ». Tout le code de Tacet est dans le paquet de l’extension : un script de contenu, une feuille de style, la fenêtre de l’extension et un script d’arrière-plan, qui ne fait qu’enregistrer, quand Tacet est installé, qu’il s’exécute sur les sites que l’utilisateur active. Il ne charge rien depuis le réseau et n’exécute aucun code des pages qu’il visite.

### Utilisation des données

Ne cochez aucun type de données : Tacet n’en collecte aucune. Cochez les trois engagements : aucune donnée n’est vendue ni transférée à des tiers, aucune n’est utilisée ni transférée à des fins sans rapport avec l’objectif unique de l’extension, et aucune n’est utilisée ni transférée pour évaluer la solvabilité ou accorder un prêt.

### URL de la politique de confidentialité

https://sebastienguillon.github.io/tacet/privacy.html

Ce champ n’accepte qu’une adresse pour toutes les langues ; la page anglaise mène à la version française par le lien « Français » en haut de page.

## addons.mozilla.org

Choisissez la langue de la fiche en haut de Edit Product Page : Français prend le texte de ce fichier, English (US) celui de `store/listing.en.md`.

- Résumé : le résumé ci-dessus, seul.
- Description : la description ci-dessus.
- Page d’accueil : https://sebastienguillon.github.io/tacet/fr/
- Site d’assistance : https://sebastienguillon.github.io/tacet/fr/aide.html
- Licence : MIT.
- Politique de confidentialité : non requise, car Tacet déclare dans son manifeste ne collecter aucune donnée.
- Code source : sélectionnez **No** à « Do You Need to Submit Source Code? » — le code n’est ni regroupé ni minifié, aucune archive des sources n’est demandée.

## Notes de version

Collées dans les notes de version (Release notes) de chaque nouvelle version sur addons.mozilla.org ; le Chrome Web Store n’a pas ce champ. La version 2026.10.20 n’est sortie que sur addons.mozilla.org ; 2026.11.22 est la première sur le Chrome Web Store.

### 2026.12.12

Chosen sites commence maintenant avec 121 sites d’information et de médias européens et américains, sous-domaines compris, afin que Tacet agisse d’emblée sur bien plus de sites sans avoir à les activer un par un. Comme avant, chaque site de la liste peut être désactivé depuis Chosen sites dans le menu de Tacet, et vos propres choix sont conservés. Avec All sites, rien ne change.

### 2026.12.1

Chosen sites commence maintenant avec une liste de sites d’information, sous-domaines compris : Tacet s’y exécute sans qu’il faille les activer. Une nouvelle ligne Chosen sites dans le menu de Tacet compte les sites où il s’exécute et les liste, chacun avec son interrupteur : désactivez-en un, et Tacet n’y touche plus. Les sites que vous avez activés vous-même viennent en premier. Avec All sites, rien ne change.

### 2026.11.28

Nouvelle apparence pour le menu de Tacet : sombre, avec des interrupteurs à droite et, à côté du nom du site, le nombre de changements que Tacet a apportés à la page. Chaque état dit maintenant clairement ce que Tacet a fait, ou pourquoi il n’a rien fait. Sur Android, le menu occupe tout l’écran et ses commandes sont plus grandes. Lors d’une nouvelle installation, Tacet est réglé sur Chosen sites, désormais en tête de liste : il ne s’exécute alors que sur les sites que vous activez. Si Tacet est déjà installé, il continue de s’exécuter sur les mêmes sites qu’avant.

### 2026.11.22

Choisissez où Tacet s’exécute, en haut de son menu : sur tous les sites, comme avant ; seulement sur les sites que vous activez, pour qu’il ne touche à aucun autre ; ou sur aucun. Zap now fonctionne toujours sur la page en cours, quel que soit le choix. Sur un site où Tacet est désactivé, il ne change plus rien pendant le chargement de la page.

### 2026.10.20

Première version. Tacet masque les murs de consentement, les fenêtres de cookies et les fenêtres de lettre d’information, de notifications et d’anti-bloqueur de publicité qui s’ouvrent d’elles-mêmes, avec les voiles derrière elles et le blocage du défilement qu’elles laissent, sans cliquer sur Accepter ni Refuser. Il rétablit le contenu qu’un mur a flouté ou désactivé, laisse en place ce que vous ouvrez vous-même, et s’efface quand vous ouvrez les réglages de cookies d’un site. Son menu liste ce qu’il a masqué et pourquoi, et permet de masquer ce qui reste, d’annuler ses changements sur une page ou de le désactiver pour un site.

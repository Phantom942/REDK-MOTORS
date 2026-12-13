# RED-K MOTORS — Feuille de route technique v1.0

Cette feuille de route publique décrit uniquement les travaux techniques du site. Les données, objectifs internes et outils de gestion privés restent hors du dépôt. Les tâches ci-dessous sont proposées ; elles ne sont pas déclarées réalisées.

## P0 — Établir la référence
- [ ] Inventorier les composants, données, workflows et PR ouvertes ; relever les protections existantes.
- [ ] Exécuter le build, les audits et les tests décrits dans AGENTS.md ; consigner les résultats et les échecs reproductibles.
- [ ] Vérifier que les fichiers générés ne contiennent ni données privées ni secrets ; ne pas reproduire de secret dans un rapport.
- [ ] Vérifier les dépendances, les procédures de rollback et la séparation site public / données métier.
- Critère de sortie : inventaire et rapport de référence datés, anomalies classées, aucun changement de production non autorisé.

## P1 — Fiabiliser le parcours client
- [ ] Vérifier sur mobile les parcours appel, WhatsApp, contact et espace professionnel.
- [ ] Distinguer événements de clic, initiation et succès vérifié ; tester refus et acceptation du consentement.
- [ ] Contrôler cohérence des informations, avis, horaires, données structurées, liens et redirections.
- [ ] Proposer les corrections par petits lots, sans supprimer les protections existantes.
- Critère de sortie : preuves de tests, absence de régression critique et contrôle du parcours de bout en bout avec autorisation pour les envois réels.

## P2 — Simplification et maintenabilité
- [ ] Cartographier les sources de données et repérer les duplications.
- [ ] Supprimer uniquement les duplications démontrées inutiles ; préserver les contrats et URLs.
- [ ] Documenter les responsabilités de chaque composant et les opérations manuelles.
- Critère de sortie : gains mesurables, tests de régression et documentation à jour.

## P3 — Préparer les intégrations
- [ ] Définir les contrats d'intégration nécessaires avant toute connexion à un outil métier.
- [ ] Utiliser un environnement et un stockage privés avec authentification, autorisation et données de test fictives.
- [ ] Évaluer les coûts et la maintenabilité avant tout nouveau service.
- Critère de sortie : architecture et modèle de données validés, tests d'autorisation, export et restauration vérifiés avant utilisation de données réelles.

## Suivi
Pour chaque tâche : lier une issue/PR, préciser les critères d'acceptation, joindre les preuves et distinguer proposé, en cours, vérifié et déployé. Aucun déploiement automatique n'est demandé par ce document.

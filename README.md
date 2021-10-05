# Samhandling.org

Dette er et eksempel på hvordan samhandling.org kan løses og ikke endelig. 
Tanken er at dette skal brukes som et eksempel på løsning for videre arbeid. 

Denne løsningen benytter seg av github, docker, azure app service og react med material UI. 

Docker bygger et image av main branchen til prosjektet og alt som blir pushet til main branchen vil bli pushet til produksjon. 
Det er for øyeblikket ikke satt opp automatisk trigger på docker for bygging av image og pushing til azure app service. 

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const objections = [
  {
    id: "1",
    objection: "Je n'en ai pas besoin",
    response: "Tout le monde a besoin d'être pris en charge en cas de maladie, d'accident ou d'agression, d'autant plus que c'est de l'argent qui sera directement versé sur votre compte…"
  },
  {
    id: "2",
    objection: "Je veux réfléchir",
    response: "C'est tout à votre honneur, c'est normal de réfléchir et c'est pour cette raison que la loi vous donne 14 jours de rétractation et de réflexion. Ce que nous faisons là c'est de vous aider à recevoir votre contrat chez vous avec tous les détails et en cas de besoin n'hésitez surtout pas à rentrer en contact avec nous…"
  },
  {
    id: "3",
    objection: "Je suis déjà couvert",
    response: "Par quoi êtes-vous couvert ? Parce que vous n'avez pas encore activé vos indemnités journalières hospitalières qui prendront effet à partir du 1er du mois prochain et c'est la raison de notre appel…"
  },
  {
    id: "4",
    objection: "Je suis trop jeune pour m'en préoccuper",
    response: "Peu importe votre âge ou ce que vous faites-vous pourriez être hospitalisé suite à une maladie, un accident ou une agression donc bien sûr vous êtes concerné… et si vous avez vos indemnités déjà mises en place ça sera de l'argent libre d'utilisation qui sera directement versé sur votre compte pour chaque journée passée à l'hôpital…"
  },
  {
    id: "5",
    objection: "Je n'ai pas le temps maintenant",
    response: "C'est vrai que je vous prends au dépourvu mais il est vraiment très important qu'on termine la procédure aujourd'hui donc accordez moi juste 2 ou 3 minutes vite fait et je vous libère…"
  },
  {
    id: "6",
    objection: "Je suis en bonne santé / ce n'est pas ma priorité",
    response: "C'est une bonne nouvelle que vous soyez en bonne santé c'est parfait mais il y a des cas de maladie, d'accident ou d'agression qui vous surprennent et si vous avez vos indemnités déjà mises en place ça sera de l'argent libre d'utilisation qui sera directement versé sur votre compte pour chaque journée passée à l'hôpital…"
  },
  {
    id: "7",
    objection: "Je verrai plus tard",
    response: "Je comprends mais cela fait un bon moment que nous tentons de rentrer en contact avec vous mais en vain, c'est une opportunité aujourd'hui qu'on a de mettre en place votre garantie et de vous envoyer le tout rapidement par courrier donc je vais vous prendre 2 ou 3 minutes vite fait pour m'assurer de vos informations…"
  },
  {
    id: "8",
    objection: "Ma mutuelle / Ma caisse me couvre déjà",
    response: "C'est très important que vous ayez votre mutuelle d'ailleurs moi également j'ai ma mutuelle mais j'ai en plus mes indemnités journalières hospitalières dans ce sens où les indemnités viennent compléter ce que la mutuelle ne prend pas en charge comme les dépassements d'honoraire et les restes à charge…"
  },
  {
    id: "9",
    objection: "Je suis fonctionnaire je n'ai pas besoin de plus",
    response: "Peu importe votre statut vous pourriez être hospitalisé suite à une maladie, un accident ou une agression donc bien sûr vous êtes concerné… et si vous avez vos indemnités déjà mises en place ça sera de l'argent libre d'utilisation qui sera directement versé sur votre compte pour chaque journée passée à l'hôpital…"
  },
  {
    id: "10",
    objection: "Je ne donne pas d'info par téléphone",
    response: "Je comprends, c'est normal, mais les informations sensibles comme les numéros de la carte bancaire donc rassurez-vous, en plus vous allez tout recevoir par mail et par courrier…"
  },
  {
    id: "11",
    objection: "Je ne connais pas votre cabinet",
    response: "Nous sommes le cabinet PHP COURTAGE / GIF (groupe international français des assurances) partenaire à plusieurs compagnies d'assurances et nous avons un code ORIAS qui est le 23000570 / 24002437, que vous soyez rassuré je vous invite à le vérifier sur le site officiel de l'ORIAS."
  },
  {
    id: "12",
    objection: "Je ne signe rien sans rencontrer quelqu'un",
    response: "Je comprends votre méfiance et c'est normal, mais aujourd'hui nous sommes à l'ère des nouvelles technologies donc plus besoin de se déplacer, en plus la signature électronique a la même valeur juridique que la signature manuscrite et vous est recevoir les documents contractuels le plus rapidement possible…"
  },
  {
    id: "13",
    objection: "C'est trop cher",
    response: "C'est vrai qu'on ne connaît pas vos finances et pour ce fait on doit vous faire un geste commercial en réduisant la cotisation pour vous…"
  },
  {
    id: "14",
    objection: "Envoyez-moi un courrier ou un mail, je verrai plus tard",
    response: "Bien sûr c'est ce que nous sommes en train de faire mais ce que vous recevrez le plus rapidement possible par mail et par courrier, je vous laisse juste le numéro de mon pôle et si besoin nous devons absolument terminer la procédure maintenant…"
  }
]

const scriptComplet = `═══════════════════════════════════════════════════════════════
                    SCRIPT DE VENTE COMPLET
═══════════════════════════════════════════════════════════════

📞 INTRODUCTION
────────────────────────────────────────────────────────────────
Bonjour,
Je me présente : [votre prénom et nom], du cabinet PHP (ou GIE).
Je vous contacte au sujet des indemnités journalières hospitalières.

Avez-vous déjà reçu le courrier d'information à ce propos ?

➤ Si NON : pas de souci, je peux vous le renvoyer immédiatement 
   afin que vous le receviez très rapidement.

📋 PRÉSENTATION DE LA GARANTIE
────────────────────────────────────────────────────────────────
Ce courrier concerne une garantie d'allocations journalières, 
versées en cas d'hospitalisation due à :

• une maladie,
• un accident,
• ou une agression.

Il s'agit d'un versement en espèces, net d'impôt et libre d'utilisation :
vous pouvez l'utiliser pour vos factures, vos courses, votre épargne 
ou tout autre besoin.

⚠️ Ce n'est pas un remboursement, mais bien un montant versé 
   directement sur votre compte.

💰 FORMULE PROPOSÉE : GOLDEN PRÉVOYANCE F5 (assurée par Kiassure)
────────────────────────────────────────────────────────────────
• 60 €/jour en cas d'hospitalisation pour maladie
• 120 €/jour en cas d'hospitalisation suite à un accident
• 180 €/jour en cas d'hospitalisation suite à une agression

💶 Tarif : [xx €]/mois + 10 € de frais de dossier (prélevés une seule fois)

📝 INFORMATIONS NÉCESSAIRES POUR FINALISER LE DOSSIER
────────────────────────────────────────────────────────────────
Pour compléter l'adhésion, j'aurai besoin de confirmer :

• Nom et prénom
• Date de naissance
• Adresse postale
• Adresse e-mail
• Numéro de téléphone (et vérifier s'il est inscrit sur BlocTel)
• Numéro de Sécurité sociale (pour la télétransmission)

ℹ️ Si vous êtes déjà assuré(e), seul le numéro de Sécurité sociale 
   suffit pour la vérification.

🔒 Toutes les données sont strictement confidentielles et utilisées 
   uniquement pour la gestion de votre dossier.

✅ MISE EN PLACE & VALIDATION
────────────────────────────────────────────────────────────────
Une fois vos pièces vérifiées et l'adhésion confirmée :

• Vous recevrez un courrier de bienvenue récapitulant vos garanties
• Nous pouvons activer votre couverture immédiatement ou la débuter 
  le mois prochain, selon votre choix

❓ Souhaitez-vous que l'on mette en place le dossier dès aujourd'hui 
   ou préférez-vous différer au mois prochain ?

📧 Je peux vous envoyer les documents par e-mail ou par SMS avec un 
   lien sécurisé pour la signature électronique.
🌐 Vous aurez ensuite accès à un espace client en ligne pour suivre 
   vos remboursements et déclarer vos hospitalisations.

🎯 CLÔTURE & TRANSFERT
────────────────────────────────────────────────────────────────
• Je fais un récapitulatif de tout ce qui a été validé avec vous
• Puis je transfère votre dossier à chaud au Service Qualité pour 
  validation finale
• Enfin, un envoi postal des documents officiels sera déclenché

═══════════════════════════════════════════════════════════════
                          FIN DU SCRIPT
═══════════════════════════════════════════════════════════════`

const scriptAbrege = `═══════════════════════════════════════════════════════════════
                    SCRIPT DE VENTE ABRÉGÉ
═══════════════════════════════════════════════════════════════

📞 INTRODUCTION
────────────────────────────────────────────────────────────────
Bonjour, je suis [Prénom Nom] du cabinet PHP/GIE.
Je vous appelle au sujet des indemnités journalières hospitalières.
Avez-vous reçu le courrier d'information ?

➤ Si non : je peux vous le renvoyer tout de suite.

📋 GARANTIE EN BREF
────────────────────────────────────────────────────────────────
En cas d'hospitalisation pour maladie, accident ou agression, 
vous recevez une indemnité nette d'impôt, utilisable librement.

💰 Formule Golden Prévoyance F5 – Klasseur :
• 60 €/jour maladie
• 120 €/jour accident  
• 180 €/jour agression

💶 Tarif : [xx €]/mois + 10 € de frais de dossier (une seule fois)

📝 INFOS À CONFIRMER
────────────────────────────────────────────────────────────────
Pour activer le contrat :
• Nom, prénom, date de naissance
• Adresse, e-mail, téléphone (BlocTel ?)
• N° Sécurité sociale

ℹ️ Si déjà assuré : seul le N° de Sécu suffit
🔒 Toutes vos données restent strictement confidentielles

✅ VALIDATION
────────────────────────────────────────────────────────────────
❓ Souhaitez-vous une mise en place immédiate ou le mois prochain ?

📧 Je peux envoyer un lien sécurisé par e-mail ou SMS pour 
   signature électronique.
🌐 Vous aurez ensuite un espace client pour suivi et déclarations.

🎯 CLÔTURE
────────────────────────────────────────────────────────────────
• Je récapitule
• Je transfère le dossier au Service Qualité
• Je déclenche l'envoi postal des documents

═══════════════════════════════════════════════════════════════
                          FIN DU SCRIPT
═══════════════════════════════════════════════════════════════`

export default function Home() {
  const [selectedObjection, setSelectedObjection] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* En-tête */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            Outil de Vente - Indemnités Journalières Hospitalières
          </h1>
          <p className="text-muted-foreground text-lg">
            Gérez les objections et suivez le script de vente
          </p>
        </div>

        {/* Contenu principal - deux blocs côte à côte */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Zone Traitement d'Objection */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge variant="secondary">1</Badge>
                Traitement d'Objection
              </CardTitle>
              <CardDescription>
                Cliquez sur une objection pour voir la réponse appropriée
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px] w-full rounded-md border p-4">
                <Accordion type="single" collapsible className="w-full">
                  {objections.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="text-left">
                        {item.objection}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.response}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Zone Script Complet */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge variant="secondary">2</Badge>
                Scripts de Vente
              </CardTitle>
              <CardDescription>
                Scripts de vente pour les indemnités journalières hospitalières
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="complet" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="complet">Script Complet</TabsTrigger>
                  <TabsTrigger value="abrege">Script Abrégé</TabsTrigger>
                </TabsList>
                <TabsContent value="complet" className="mt-4">
                  <ScrollArea className="h-[520px] w-full rounded-md border p-6">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {scriptComplet}
                    </div>
                  </ScrollArea>
                </TabsContent>
                <TabsContent value="abrege" className="mt-4">
                  <ScrollArea className="h-[520px] w-full rounded-md border p-6">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {scriptAbrege}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
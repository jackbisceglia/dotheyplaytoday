import type { MmaTrackingSubject } from "@dtpt/core/modules/subjects/variants/mma.schema";

import type { MmaSeedEncoded } from "../../schema/mma.js";

type UfcEventSeed = MmaSeedEncoded["events"][number];

// November 7 replacement main event confirmed; accessed October 31, 2026:
// https://www.ufc.com/news/ufc-fight-night-bonfim-vs-brady-updates
// Johnson–Almeida prelim placement: https://www.ufc.com/event/ufc-334
// Reese–Gall placement: https://www.ufc.com/news/fight-fight-preview-ufc-fight-night-moicano-vs-nolan
// Withdrawal sources and access dates are recorded in the catalog update PR.
// Additional UFC 333 prelims: https://www.ufc.com.br/news/ufc-333-card-completo-horarios-onde-assistir
export const events: readonly UfcEventSeed[] = [
  {
    _tag: "mma_card",
    id: "b51165b6-7428-4620-a02e-000000000002",
    sourceId: "mma_card:ufc:b51165b6-7428-4620-a02e-000000000002",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-october-10-2026",
    startsAt: "2026-10-10T21:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Allen vs Duncan",
      category: "fight_night",
      venue: {
        title: "Meta APEX",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2026-10-10T21:00:00.000Z",
        main: "2026-10-11T00:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Brendan Allen",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Christian Leroy Duncan",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Matheus Camilo",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jai Herbert",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Loopy Godinez",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ketlen Souza",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Andre Fili",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kai Kamaka III",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Malcolm Wellmaker",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Otari Tanzilovi",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Julius Walker",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gerald Meerschaert",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Francisco Prado",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ismael Bonfim",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Niko Price",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Leon Shahbazyan",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Felipe Franco",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Brendson Ribeiro",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Allen Frye Jr.",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "RJ Harris",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alice Pereira",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Daria Zhelezniakova",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ernesta Kareckaitė",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Melissa Gatto",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "b51165b6-7428-4620-a02e-000000000003",
    sourceId: "mma_card:ufc:b51165b6-7428-4620-a02e-000000000003",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-october-17-2026",
    startsAt: "2026-10-17T21:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Buckley vs Malott",
      category: "fight_night",
      venue: {
        title: "Rogers Place",
        location: "Edmonton, Alberta, Canada",
      },
      timings: {
        prelims: "2026-10-17T21:00:00.000Z",
        main: "2026-10-18T00:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Joaquin Buckley",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mike Malott",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Erin Blanchfield",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jasmine Jasudavicius",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kyle Nelson",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Cristian Perez Gonzalez",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Marc-Andre Barriault",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kyle Daukaus",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Louis Jourdain",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Timmy Cuamba",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mandel Nallo",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nate Landwehr",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Tanner Boser",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jhonata Diniz",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Julien Leblanc",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nick Galanti",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Javad Mahjoub",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Joel Faglier",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jamey-Lyn Horth",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Katlyn Cerminara",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chad Anheliger",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Steven Koslow",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Melissa Croden",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chelsea Chandler",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Cody Chovancek",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "SuYoung You",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "b51165b6-7428-4620-a02e-000000000004",
    sourceId: "mma_card:ufc:b51165b6-7428-4620-a02e-000000000004",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-333",
    startsAt: "2026-10-24T14:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC 333: Volkanovski vs Evloev",
      category: "numbered",
      venue: {
        title: "Etihad Arena",
        location: "Abu Dhabi, United Arab Emirates",
      },
      timings: {
        prelims: "2026-10-24T14:00:00.000Z",
        main: "2026-10-24T18:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alexander Volkanovski",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Movsar Evloev",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Petr Yan",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Merab Dvalishvili",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Lone’er Kavanagh",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ramazan Temirov",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alexander Volkov",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Rizvan Kuniev",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Aaron Pico",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Losene Keita",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Azamat Murzakanov",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Dominick Reyes",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nikita Krylov",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Abdul Rakhman Yakhyaev",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Abus Magomedov",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Cam Rowston",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Grant Dawson",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nurullo Aliev",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Colby Thicknesse",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Asaf Chopurov",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Abubakar Vagaev",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jacob Malkoun",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Bolaji Oki",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Daniel Santos",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kody Steele",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Noah Gugnon",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Iasmin Lucindo",
          fightId: "fight-14",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nicolle Caliari",
          fightId: "fight-14",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "b51165b6-7428-4620-a02e-000000000005",
    sourceId: "mma_card:ufc:b51165b6-7428-4620-a02e-000000000005",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-october-31-2026",
    startsAt: "2026-10-31T21:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Moicano vs Nolan",
      category: "fight_night",
      venue: {
        title: "Meta APEX",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2026-10-31T21:00:00.000Z",
        main: "2026-11-01T00:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Renato Moicano",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Tom Nolan",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Randy Brown",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jacobe Smith",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Yana Santos",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Luana Santos",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jean-Paul Lebosnoyani",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Farman Hasanov",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ode' Osbourne",
          fightId: "fight-12",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Cody Durden",
          fightId: "fight-12",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Francis Marshall",
          fightId: "fight-5",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Dakota Hope",
          fightId: "fight-5",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Rodrigo Sezinando",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Theodor Berggren",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Julian Erosa",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "JeongYeong Lee",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nick Klein",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Joseph Kropschot",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Talita Alencar",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Piera Rodriguez",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Lucia Szabova",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Tainara Lisboa",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Zachary Reese",
          fightId: "fight-13",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mickey Gall",
          fightId: "fight-13",
          placement: "main",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "b51165b6-7428-4620-a02e-000000000006",
    sourceId: "mma_card:ufc:b51165b6-7428-4620-a02e-000000000006",
    availability: "active",
    // Placement: https://us.ufcespanol.com/event/ufc-fight-night-november-07-2026
    sourceUrl:
      "https://www.ufc.com/news/ufc-fight-night-bonfim-vs-brady-updates",
    startsAt: "2026-11-07T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Cortes-Acosta vs Walker",
      category: "fight_night",
      venue: {
        title: "Meta APEX",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2026-11-07T22:00:00.000Z",
        main: "2026-11-08T01:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Waldo Cortes Acosta",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Johnny Walker",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Tatiana Suarez",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Virna Jandiroba",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Davey Grant",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Elijah Smith",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Seokhyeon Ko",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Wellington Turman",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Billy Elekana",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Lucas Fernando",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mantas Kondratavicius",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Andre Petroski",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gabriel Lorenço",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Karine Silva",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gabriella Fernandes",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "José Delano",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Murtazali Magomedov",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Keiichiro Nakamura",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ollie Schmid",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Austin Bashi",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Lucas Brennan",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Priscila Cachoeira",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nina Milošević",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jonny Parsons",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "José Souza",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mitch Raposo",
          fightId: "fight-14",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Marcos Degli",
          fightId: "fight-14",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "ab1a300b-f6d4-4e34-b666-5486fe8b38b9",
    sourceId: "mma_card:ufc:ab1a300b-f6d4-4e34-b666-5486fe8b38b9",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-334",
    startsAt: "2026-11-14T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC 334: Gane vs Hokit",
      category: "numbered",
      venue: {
        title: "Madison Square Garden",
        location: "New York, New York, United States",
      },
      timings: {
        prelims: "2026-11-14T22:00:00.000Z",
        main: "2026-11-15T02:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ciryl Gane",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Josh Hokit",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kayla Harrison",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Amanda Nunes",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Caio Borralho",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Yousri Belgaroui",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Uroš Medić",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kevin Holland",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Bilal Hasan",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Luis Gurule",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Stephen Thompson",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Charles Radtke",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Drew Dober",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chris Duncan",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jim Miller",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Terrance McKinney",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Donte Johnson",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Cesar Almeida",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Macy Chiasson",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Bia Mesquita",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Juan Diaz",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
    ],
  },
  // Main/co-main confirmed October 12; accessed October 20, 2026:
  // https://www.ufc.com/news/former-champion-jiri-prochazka-takes-undefeated-navajo-stirling-ufc-returns-doha-november-21
  // Other announced bouts remain withheld until UFC confirms segment placement.
  {
    _tag: "mma_card",
    id: "58daebd8-00ad-4816-8461-d58232b67a57",
    sourceId: "mma_card:ufc:58daebd8-00ad-4816-8461-d58232b67a57",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-november-21-2026",
    startsAt: "2026-11-21T15:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Prochazka vs Stirling",
      category: "fight_night",
      venue: {
        title: "ABHA Arena",
        location: "Doha, Qatar",
      },
      timings: {
        prelims: "2026-11-21T15:00:00.000Z",
        main: "2026-11-21T18:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jiří Procházka",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Navajo Stirling",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Aljamain Sterling",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kevin Vallejos",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Dan Hooker",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Brian Ortega",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jared Cannonier",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ikram Aliskerov",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jake Matthews",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Tahir Abdullayev",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Amir Albazi",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alessandro Costa",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Dom Mar Fan",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nikolas Motta",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kyoji Horiguchi",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Asu Almabayev",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Aleksandre Topuria",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Santiago Luna",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Shamil Gaziev",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Tallison Teixeira",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Diyar Nurgozhay",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alik Lorenz",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "bd0137c3-1f3f-4996-8638-05eab994a92f",
    sourceId: "mma_card:ufc:bd0137c3-1f3f-4996-8638-05eab994a92f",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-december-05-2026",
    startsAt: "2026-12-05T15:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Adesanya vs Kopylov",
      category: "fight_night",
      venue: {
        title: "The Venue",
        location: "Riyadh, Saudi Arabia",
      },
      timings: {
        prelims: "2026-12-05T15:00:00.000Z",
        main: "2026-12-05T18:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Israel Adesanya",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Roman Kopylov",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ian Machado Garry",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Yaroslav Amosov",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Bruno Silva",
          fightId: "fight-3",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jafel Filho",
          fightId: "fight-3",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Uran Satybaldiev",
          fightId: "fight-4",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ivan Gnizditskiy",
          fightId: "fight-4",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Marco Tulio",
          fightId: "fight-5",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jun Yong Park",
          fightId: "fight-5",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mairon Santos",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Akbar Abdullaev",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Magomed Tuchalov",
          fightId: "fight-7",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ion Cutelaba",
          fightId: "fight-7",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Pavel Andrusca",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mahammadali Osmanli",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Modestino Rodrigues",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Matthieu Duclos",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Abdul Hussein",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Hecher Sosa",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Mateusz Rebecki",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Elves Brener",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Luke Riley",
          fightId: "fight-12",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gabriel Santos",
          fightId: "fight-12",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Levan Chokheli",
          fightId: "fight-13",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Islam Dulatov",
          fightId: "fight-13",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Anvarbek Daniyalbekov",
          fightId: "fight-14",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Robert Bryczek",
          fightId: "fight-14",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "676456a3-0550-4755-a609-9c259b1bd37f",
    sourceId: "mma_card:ufc:676456a3-0550-4755-a609-9c259b1bd37f",
    availability: "active",
    sourceUrl: "https://www.ufc.com/event/ufc-335",
    startsAt: "2026-12-12T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC 335: Oliveira vs Lopes",
      category: "numbered",
      venue: {
        title: "T-Mobile Arena",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2026-12-12T22:00:00.000Z",
        main: "2026-12-13T02:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Charles Oliveira",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Diego Lopes",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alex Pereira",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Sergei Pavlovich",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Brandon Moreno",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Charles Johnson",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Damian Pinas",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Christopher Ewert",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jacqueline Cavalcanti",
          fightId: "fight-5",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Michelle Montague",
          fightId: "fight-5",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Quentin Pasley",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Junior Tafa",
          fightId: "fight-6",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Roque Conceicao",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Nilson Rojas",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kyler Phillips",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ethyn Ewing",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chase Hooper",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chris Padilla",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chris Gutierrez",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Cody Haddon",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Angela Hill",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Shanelle Dyer",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Malcolm Wellmaker",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "John Yannis",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "King Green",
          fightId: "fight-13",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Jared Gordon",
          fightId: "fight-13",
          placement: "main",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "cc81f9ae-8718-4684-bee8-e06dd7b11cc4",
    sourceId: "mma_card:ufc:cc81f9ae-8718-4684-bee8-e06dd7b11cc4",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-january-16-2027",
    availability: "active",
    startsAt: "2027-01-16T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Rodriguez vs Garcia",
      category: "fight_night",
      venue: {
        title: "American Airlines Center",
        location: "Dallas, Texas, United States",
      },
      timings: {
        prelims: "2027-01-16T22:00:00.000Z",
        main: "2027-01-17T01:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Yair Rodriguez",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Steve Garcia",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Daniel Rodriguez",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Roberto Soldić",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chidi Njokuani",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ignacio Bahamondes",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Geoff Neal",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Chris Curtis",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Diego Ferreira",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "MarQuel Mederos",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Magomed Zaynukov",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Piero Guaylupo",
          fightId: "fight-6",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Steven Asplund",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gokhan Saricam",
          fightId: "fight-7",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gilbert Urbina",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Robert Valentin",
          fightId: "fight-8",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ryan Spann",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Louie Sutherland",
          fightId: "fight-9",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Kennedy Nzechukwu",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Elisha Ellison",
          fightId: "fight-10",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Alden Coria",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Michael Aljarouj",
          fightId: "fight-11",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Sam Hughes",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Karolina Kowalkiewicz",
          fightId: "fight-12",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "John Garza",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Toshiomi Kazama",
          fightId: "fight-13",
          placement: "prelims",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "4a768563-e39a-48a8-8a55-21a73c05b481",
    sourceId: "mma_card:ufc:4a768563-e39a-48a8-8a55-21a73c05b481",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-january-23-2027",
    availability: "active",
    startsAt: "2027-01-23T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Brady vs Bonfim",
      category: "fight_night",
      venue: {
        title: "Meta APEX",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2027-01-23T22:00:00.000Z",
        main: "2027-01-24T01:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Sean Brady",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Gabriel Bonfim",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Pat Sabatini",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Vinicius Oliveira",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Neil Magny",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Daniil Donchenko",
          fightId: "fight-3",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Azamat Bekoev",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Eric McConico",
          fightId: "fight-4",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Yadier del Valle",
          fightId: "fight-5",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Ezra Elliot",
          fightId: "fight-5",
          placement: "main",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "fce46aa0-dc42-424a-ab88-3df7e8452c6f",
    sourceId: "mma_card:ufc:fce46aa0-dc42-424a-ab88-3df7e8452c6f",
    sourceUrl: "https://www.ufc.com/event/ufc-336",
    availability: "active",
    startsAt: "2027-01-30T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC 336: Van vs Kape",
      category: "numbered",
      venue: {
        title: "Scotiabank Arena",
        location: "Toronto, Ontario, Canada",
      },
      timings: {
        prelims: "2027-01-30T22:00:00.000Z",
        main: "2027-01-31T02:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Joshua Van",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Manel Kape",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Carlos Prates",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Michael Morales",
          fightId: "fight-2",
          placement: "main",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "ef879fc5-f6b2-49d8-a681-62bed5f8f058",
    sourceId: "mma_card:ufc:ef879fc5-f6b2-49d8-a681-62bed5f8f058",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-february-06-2027",
    availability: "active",
    startsAt: "2027-02-06T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Salkilld vs Saint Denis",
      category: "fight_night",
      venue: {
        title: "Afterpay Arena",
        location: "Sydney Olympic Park, New South Wales, Australia",
      },
      timings: {
        prelims: "2027-02-06T22:00:00.000Z",
        main: "2027-02-07T01:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Quillan Salkilld",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Benoît Saint Denis",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Bogdan Guskov",
          fightId: "fight-2",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Robert Whittaker",
          fightId: "fight-2",
          placement: "main",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "f5f57a96-74b7-40b4-81f8-09019867ca82",
    sourceId: "mma_card:ufc:f5f57a96-74b7-40b4-81f8-09019867ca82",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-february-13-2027",
    availability: "active",
    startsAt: "2027-02-13T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: Pyfer vs Nickal",
      category: "fight_night",
      venue: {
        title: "Rocket Arena",
        location: "Cleveland, Ohio, United States",
      },
      timings: {
        prelims: "2027-02-13T22:00:00.000Z",
        main: "2027-02-14T01:00:00.000Z",
      },
    },
    participants: [
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Joe Pyfer",
          fightId: "fight-1",
          placement: "main",
        },
      },
      {
        _tag: "mma_card",
        details: {
          _tag: "mma_card",
          title: "Bo Nickal",
          fightId: "fight-1",
          placement: "main",
        },
      },
    ],
  },
  {
    _tag: "mma_card",
    id: "8ac0a855-bd30-4b0e-9ffe-d81d0e99f9a3",
    sourceId: "mma_card:ufc:8ac0a855-bd30-4b0e-9ffe-d81d0e99f9a3",
    sourceUrl: "https://www.ufc.com/event/ufc-337",
    availability: "active",
    startsAt: "2027-02-20T20:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC 337",
      category: "numbered",
      venue: {
        title: "Kia Center",
        location: "Orlando, Florida, United States",
      },
      timings: {
        prelims: "2027-02-20T20:00:00.000Z",
        main: "2027-02-20T22:00:00.000Z",
      },
    },
    participants: [],
  },
  {
    _tag: "mma_card",
    id: "592404b7-a28b-4ff6-88e4-0db374b1b168",
    sourceId: "mma_card:ufc:592404b7-a28b-4ff6-88e4-0db374b1b168",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-february-27-2027",
    availability: "active",
    startsAt: "2027-02-27T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: February 27, 2027",
      category: "fight_night",
      venue: {
        title: "Meta APEX",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2027-02-27T22:00:00.000Z",
        main: "2027-02-28T01:00:00.000Z",
      },
    },
    participants: [],
  },
  {
    _tag: "mma_card",
    id: "bac44a6b-6fb0-4583-99a8-24d7fe11297c",
    sourceId: "mma_card:ufc:bac44a6b-6fb0-4583-99a8-24d7fe11297c",
    sourceUrl: "https://www.ufc.com/event/ufc-fight-night-march-06-2027",
    availability: "active",
    startsAt: "2027-03-06T22:00:00.000Z",
    details: {
      _tag: "mma_card",
      leagueId: "ufc",
      title: "UFC Fight Night: March 6, 2027",
      category: "fight_night",
      venue: {
        title: "Meta APEX",
        location: "Las Vegas, Nevada, United States",
      },
      timings: {
        prelims: "2027-03-06T22:00:00.000Z",
        main: "2027-03-07T01:00:00.000Z",
      },
    },
    participants: [],
  },
];

export const getFighterFeedIds = (title: string) =>
  events
    .values()
    .filter((event) =>
      event.participants.some(
        (participant) => participant.details.title === title,
      ),
    )
    .map((event) => event.sourceId)
    .toArray();

export const getTrackingFeedIds = (scope: MmaTrackingSubject["scope"]) =>
  events
    .values()
    .filter((event) => scope === "all" || event.details.category === "numbered")
    .map((event) => event.sourceId)
    .toArray();

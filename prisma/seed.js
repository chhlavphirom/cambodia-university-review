
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const universities = [
  { id: 1, name: "Royal University of Phnom Penh", shortName: "RUPP", location: "Phnom Penh", foundingYear: 1960, type: "PUBLIC", description: "A major public university offering a wide range of academic programs." },
  { id: 2, name: "Institute of Technology of Cambodia", shortName: "ITC", location: "Phnom Penh", foundingYear: 1964, type: "PUBLIC", description: "A leading institution specializing in science, technology and engineering." },
  { id: 3, name: "Royal University of Law and Economics", shortName: "RULE", location: "Phnom Penh", foundingYear: 1949, type: "PUBLIC", description: "An institution specializing in law, economics and business." },
  { id: 4, name: "National University of Management", shortName: "NUM", location: "Phnom Penh", foundingYear: 1983, type: "PUBLIC", description: "A higher education institution focused on management and business." },
  { id: 5, name: "University of Health Sciences", shortName: "UHS", location: "Phnom Penh", foundingYear: 1946, type: "PUBLIC", description: "A higher education institution specializing in health sciences." },
  { id: 6, name: "Royal University of Agriculture", shortName: "RUA", location: "Phnom Penh", foundingYear: 1964, type: "PUBLIC", description: "An institution specializing in agriculture and related sciences." },
  { id: 7, name: "Royal University of Fine Arts", shortName: "RUFA", location: "Phnom Penh", foundingYear: 1918, type: "PUBLIC", description: "An institution dedicated to fine arts and Cambodian cultural heritage." },
  { id: 8, name: "University of Battambang", shortName: "UBB", location: "Battambang", foundingYear: 2007, type: "PUBLIC", description: "A public university serving students in northwestern Cambodia." },
  { id: 9, name: "National Polytechnic Institute of Cambodia", shortName: "NPIC", location: "Phnom Penh", foundingYear: null, type: "PUBLIC", description: "A public technical and vocational education institute specializing in engineering, technology, and professional skills." },  { id: 10, name: "National Meanchey University", shortName: "NMU", location: "Banteay Meanchey", foundingYear: 2007, type: "PUBLIC", logo: "/universities/nmu.png", description: "A public higher education institution in northwestern Cambodia." },
  { id: 11, name: "University of Kratie", shortName: "UK", location: "Kratie", foundingYear: 2015, type: "PUBLIC", description: "A public university serving students in Kratie province." },
  { id: 12, name: "National University of Chea Sim Kamchaymear", shortName: "NUCK", location: "Prey Veng", foundingYear: 1992, type: "PUBLIC", description: "A public higher education institution in Prey Veng province." },
  { id: 13, name: "Norton University", shortName: "NU", location: "Phnom Penh", foundingYear: 1996, type: "PRIVATE", description: "A private university offering programs in several academic fields." },
  { id: 14, name: "Paññāsāstra University of Cambodia", shortName: "PUC", location: "Phnom Penh", foundingYear: 1997, type: "PRIVATE", description: "A private university offering English-language higher education." },
  { id: 15, name: "Paragon International University", shortName: "PIU", location: "Phnom Penh", foundingYear: 2010, type: "PRIVATE", description: "A private university offering internationally oriented academic programs." },
  { id: 16, name: "University of Puthisastra", shortName: "UP", location: "Phnom Penh", foundingYear: 2007, type: "PRIVATE", description: "A private university with programs in health sciences and other fields." },
  { id: 17, name: "Build Bright University", shortName: "BBU", location: "Phnom Penh", foundingYear: 2000, type: "PRIVATE", description: "A private university with campuses in several Cambodian provinces." },
  { id: 18, name: "Kirirom Institute of Technology", shortName: "KIT", location: "Kampong Speu", foundingYear: 2014, type: "PRIVATE", description: "An institution focused on technology, innovation and engineering." },
  { id: 19, name: "The University of Cambodia", shortName: "UC", location: "Phnom Penh", foundingYear: 2003, type: "PRIVATE", description: "A private university offering undergraduate and graduate programs." },
  { id: 20, name: "American University of Phnom Penh", shortName: "AUPP", location: "Phnom Penh", foundingYear: null, type: "PRIVATE", description: "A private university offering internationally oriented education." },
];

async function main() {
  const logoById = {
    1: "/universities/rupp.png",
    2: "/universities/itc.png",
    3: "/universities/rule.png",
    4: "/universities/num.png",
    5: "/universities/uhs.png",
    6: "/universities/rua.png",
    7: "/universities/rufa.png",
    8: "/universities/ubb.png",
    9: "/universities/npic.png",
    10: null, // NMU logo not available yet
    11: "/universities/uk.png",
    12: "/universities/nuck.png",
    13: "/universities/norton.png",
    14: "/universities/puc.png",
    15: "/universities/paragon.png",
    16: "/universities/puthisastra.png",
    17: "/universities/bbu.png",
    18: "/universities/kit.png",
    19: "/universities/uc.png",
    20: "/universities/aupp.png",
  };

  for (const university of universities) {
    const data = {
      ...university,
      logo: logoById[university.id] ?? null,
    };

    await prisma.university.upsert({
      where: { id: university.id },
      update: data,
      create: data,
    });
  }

  console.log("Successfully updated university logos!");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

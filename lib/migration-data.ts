/**
 * Arrival and departure timing per state, computed by
 * scripts/fetch-migration-timing.mjs and committed as JSON.
 *
 * Every date traces back to one dataset: EOD – eBird Observation Dataset,
 * Cornell Lab of Ornithology, via GBIF (CC BY 4.0), years 2021–2025. The method
 * is documented in the script and, for readers, on /migration.
 */
import alabama from "../data/migration/hummingbirds/alabama.json";
import alaska from "../data/migration/hummingbirds/alaska.json";
import arizona from "../data/migration/hummingbirds/arizona.json";
import arkansas from "../data/migration/hummingbirds/arkansas.json";
import california from "../data/migration/hummingbirds/california.json";
import colorado from "../data/migration/hummingbirds/colorado.json";
import connecticut from "../data/migration/hummingbirds/connecticut.json";
import delaware from "../data/migration/hummingbirds/delaware.json";
import florida from "../data/migration/hummingbirds/florida.json";
import georgia from "../data/migration/hummingbirds/georgia.json";
import hawaii from "../data/migration/hummingbirds/hawaii.json";
import idaho from "../data/migration/hummingbirds/idaho.json";
import illinois from "../data/migration/hummingbirds/illinois.json";
import indiana from "../data/migration/hummingbirds/indiana.json";
import iowa from "../data/migration/hummingbirds/iowa.json";
import kansas from "../data/migration/hummingbirds/kansas.json";
import kentucky from "../data/migration/hummingbirds/kentucky.json";
import louisiana from "../data/migration/hummingbirds/louisiana.json";
import maine from "../data/migration/hummingbirds/maine.json";
import maryland from "../data/migration/hummingbirds/maryland.json";
import massachusetts from "../data/migration/hummingbirds/massachusetts.json";
import michigan from "../data/migration/hummingbirds/michigan.json";
import minnesota from "../data/migration/hummingbirds/minnesota.json";
import mississippi from "../data/migration/hummingbirds/mississippi.json";
import missouri from "../data/migration/hummingbirds/missouri.json";
import montana from "../data/migration/hummingbirds/montana.json";
import nebraska from "../data/migration/hummingbirds/nebraska.json";
import nevada from "../data/migration/hummingbirds/nevada.json";
import newHampshire from "../data/migration/hummingbirds/new-hampshire.json";
import newJersey from "../data/migration/hummingbirds/new-jersey.json";
import newMexico from "../data/migration/hummingbirds/new-mexico.json";
import newYork from "../data/migration/hummingbirds/new-york.json";
import northCarolina from "../data/migration/hummingbirds/north-carolina.json";
import northDakota from "../data/migration/hummingbirds/north-dakota.json";
import ohio from "../data/migration/hummingbirds/ohio.json";
import oklahoma from "../data/migration/hummingbirds/oklahoma.json";
import oregon from "../data/migration/hummingbirds/oregon.json";
import pennsylvania from "../data/migration/hummingbirds/pennsylvania.json";
import rhodeIsland from "../data/migration/hummingbirds/rhode-island.json";
import southCarolina from "../data/migration/hummingbirds/south-carolina.json";
import southDakota from "../data/migration/hummingbirds/south-dakota.json";
import tennessee from "../data/migration/hummingbirds/tennessee.json";
import texas from "../data/migration/hummingbirds/texas.json";
import utah from "../data/migration/hummingbirds/utah.json";
import vermont from "../data/migration/hummingbirds/vermont.json";
import virginia from "../data/migration/hummingbirds/virginia.json";
import washington from "../data/migration/hummingbirds/washington.json";
import westVirginia from "../data/migration/hummingbirds/west-virginia.json";
import wisconsin from "../data/migration/hummingbirds/wisconsin.json";
import wyoming from "../data/migration/hummingbirds/wyoming.json";
import alabamaOrioles from "../data/migration/orioles/alabama.json";
import alaskaOrioles from "../data/migration/orioles/alaska.json";
import arizonaOrioles from "../data/migration/orioles/arizona.json";
import arkansasOrioles from "../data/migration/orioles/arkansas.json";
import californiaOrioles from "../data/migration/orioles/california.json";
import coloradoOrioles from "../data/migration/orioles/colorado.json";
import connecticutOrioles from "../data/migration/orioles/connecticut.json";
import delawareOrioles from "../data/migration/orioles/delaware.json";
import floridaOrioles from "../data/migration/orioles/florida.json";
import georgiaOrioles from "../data/migration/orioles/georgia.json";
import hawaiiOrioles from "../data/migration/orioles/hawaii.json";
import idahoOrioles from "../data/migration/orioles/idaho.json";
import illinoisOrioles from "../data/migration/orioles/illinois.json";
import indianaOrioles from "../data/migration/orioles/indiana.json";
import iowaOrioles from "../data/migration/orioles/iowa.json";
import kansasOrioles from "../data/migration/orioles/kansas.json";
import kentuckyOrioles from "../data/migration/orioles/kentucky.json";
import louisianaOrioles from "../data/migration/orioles/louisiana.json";
import maineOrioles from "../data/migration/orioles/maine.json";
import marylandOrioles from "../data/migration/orioles/maryland.json";
import massachusettsOrioles from "../data/migration/orioles/massachusetts.json";
import michiganOrioles from "../data/migration/orioles/michigan.json";
import minnesotaOrioles from "../data/migration/orioles/minnesota.json";
import mississippiOrioles from "../data/migration/orioles/mississippi.json";
import missouriOrioles from "../data/migration/orioles/missouri.json";
import montanaOrioles from "../data/migration/orioles/montana.json";
import nebraskaOrioles from "../data/migration/orioles/nebraska.json";
import nevadaOrioles from "../data/migration/orioles/nevada.json";
import newHampshireOrioles from "../data/migration/orioles/new-hampshire.json";
import newJerseyOrioles from "../data/migration/orioles/new-jersey.json";
import newMexicoOrioles from "../data/migration/orioles/new-mexico.json";
import newYorkOrioles from "../data/migration/orioles/new-york.json";
import northCarolinaOrioles from "../data/migration/orioles/north-carolina.json";
import northDakotaOrioles from "../data/migration/orioles/north-dakota.json";
import ohioOrioles from "../data/migration/orioles/ohio.json";
import oklahomaOrioles from "../data/migration/orioles/oklahoma.json";
import oregonOrioles from "../data/migration/orioles/oregon.json";
import pennsylvaniaOrioles from "../data/migration/orioles/pennsylvania.json";
import rhodeIslandOrioles from "../data/migration/orioles/rhode-island.json";
import southCarolinaOrioles from "../data/migration/orioles/south-carolina.json";
import southDakotaOrioles from "../data/migration/orioles/south-dakota.json";
import tennesseeOrioles from "../data/migration/orioles/tennessee.json";
import texasOrioles from "../data/migration/orioles/texas.json";
import utahOrioles from "../data/migration/orioles/utah.json";
import vermontOrioles from "../data/migration/orioles/vermont.json";
import virginiaOrioles from "../data/migration/orioles/virginia.json";
import washingtonOrioles from "../data/migration/orioles/washington.json";
import westVirginiaOrioles from "../data/migration/orioles/west-virginia.json";
import wisconsinOrioles from "../data/migration/orioles/wisconsin.json";
import wyomingOrioles from "../data/migration/orioles/wyoming.json";
import { MIGRATION_GROUP_INFO, type MigrationGroupInfo } from "../data/migration-groups";

/** "MM-DD" on a 365-day calendar. */
export type MonthDay = string;
export type DateSpread = { median: MonthDay; earliest: MonthDay; latest: MonthDay };

export type MigrationDates = {
  /** Null when wintering birds blur the first spring arrivals. */
  firstArrivals: DateSpread | null;
  typicalArrival: DateSpread;
  peak: DateSpread;
  departureUnderway: DateSpread;
  nearlyGone: DateSpread;
};

export type MigrationTiming = {
  status: "migratory" | "year-round" | "insufficient-data";
  /** "late-summer": a southbound-only visitor; its arrival is measured up to the summer peak. */
  pattern?: "spring" | "late-summer";
  total: number;
  recordsPerYear: number[];
  winterRatio?: number;
  dates?: MigrationDates;
  feeder?: { putOut: MonthDay; takeDown: MonthDay };
};

export type MigrationYear = { year: number; records: number; firstArrivals?: MonthDay; typicalArrival: MonthDay; peak: MonthDay; departureUnderway: MonthDay; nearlyGone: MonthDay };

export type MigrationSpecies = MigrationTiming & {
  slug: string;
  commonName: string;
  scientificName: string;
  gbifTaxonKey: number;
  /** Share of the state's records of the whole group. */
  shareOfGroup: number;
  byYear?: MigrationYear[];
  /** Share of all bird records per day (7-day mean, average of the years), 1 January first. */
  daily?: number[];
};

export type MigrationArea = MigrationTiming & { key: string; label: string; species: string };

export type StateMigration = {
  group: string;
  state: string;
  stateName: string;
  source: { name: string; publisher: string; distributor: string; datasetKey: string; url: string; license: string; licenseUrl: string; query: string };
  years: string;
  retrievedAt: string;
  totalRecords: number;
  totalByYear: number[];
  groupRecords: number;
  mainSpecies: string | null;
  species: MigrationSpecies[];
  areas?: MigrationArea[];
};

export const MIGRATION_GROUPS = ["hummingbirds", "orioles"] as const;
export type MigrationGroup = (typeof MIGRATION_GROUPS)[number];

const DATA: Record<MigrationGroup, Record<string, StateMigration>> = {
  hummingbirds: {
    alabama,
    alaska,
    arizona,
    arkansas,
    california,
    colorado,
    connecticut,
    delaware,
    florida,
    georgia,
    hawaii,
    idaho,
    illinois,
    indiana,
    iowa,
    kansas,
    kentucky,
    louisiana,
    maine,
    maryland,
    massachusetts,
    michigan,
    minnesota,
    mississippi,
    missouri,
    montana,
    nebraska,
    nevada,
    "new-hampshire": newHampshire,
    "new-jersey": newJersey,
    "new-mexico": newMexico,
    "new-york": newYork,
    "north-carolina": northCarolina,
    "north-dakota": northDakota,
    ohio,
    oklahoma,
    oregon,
    pennsylvania,
    "rhode-island": rhodeIsland,
    "south-carolina": southCarolina,
    "south-dakota": southDakota,
    tennessee,
    texas,
    utah,
    vermont,
    virginia,
    washington,
    "west-virginia": westVirginia,
    wisconsin,
    wyoming,
  } as unknown as Record<string, StateMigration>,
  orioles: {
    alabama: alabamaOrioles,
    alaska: alaskaOrioles,
    arizona: arizonaOrioles,
    arkansas: arkansasOrioles,
    california: californiaOrioles,
    colorado: coloradoOrioles,
    connecticut: connecticutOrioles,
    delaware: delawareOrioles,
    florida: floridaOrioles,
    georgia: georgiaOrioles,
    hawaii: hawaiiOrioles,
    idaho: idahoOrioles,
    illinois: illinoisOrioles,
    indiana: indianaOrioles,
    iowa: iowaOrioles,
    kansas: kansasOrioles,
    kentucky: kentuckyOrioles,
    louisiana: louisianaOrioles,
    maine: maineOrioles,
    maryland: marylandOrioles,
    massachusetts: massachusettsOrioles,
    michigan: michiganOrioles,
    minnesota: minnesotaOrioles,
    mississippi: mississippiOrioles,
    missouri: missouriOrioles,
    montana: montanaOrioles,
    nebraska: nebraskaOrioles,
    nevada: nevadaOrioles,
    "new-hampshire": newHampshireOrioles,
    "new-jersey": newJerseyOrioles,
    "new-mexico": newMexicoOrioles,
    "new-york": newYorkOrioles,
    "north-carolina": northCarolinaOrioles,
    "north-dakota": northDakotaOrioles,
    ohio: ohioOrioles,
    oklahoma: oklahomaOrioles,
    oregon: oregonOrioles,
    pennsylvania: pennsylvaniaOrioles,
    "rhode-island": rhodeIslandOrioles,
    "south-carolina": southCarolinaOrioles,
    "south-dakota": southDakotaOrioles,
    tennessee: tennesseeOrioles,
    texas: texasOrioles,
    utah: utahOrioles,
    vermont: vermontOrioles,
    virginia: virginiaOrioles,
    washington: washingtonOrioles,
    "west-virginia": westVirginiaOrioles,
    wisconsin: wisconsinOrioles,
    wyoming: wyomingOrioles,
  } as unknown as Record<string, StateMigration>,
};

export function isMigrationGroup(value: string): value is MigrationGroup {
  return (MIGRATION_GROUPS as readonly string[]).includes(value);
}

export function migrationGroupInfo(group: MigrationGroup): MigrationGroupInfo {
  return MIGRATION_GROUP_INFO[group];
}

export function getStateMigration(group: MigrationGroup, stateSlug: string): StateMigration | undefined {
  return DATA[group][stateSlug];
}

export function getGroupMigration(group: MigrationGroup): StateMigration[] {
  return Object.values(DATA[group]);
}

/** The state's main spring migrant, or undefined when none has a datable arrival. */
export function mainMigrant(data: StateMigration): (MigrationSpecies & { dates: MigrationDates; feeder: { putOut: MonthDay; takeDown: MonthDay } }) | undefined {
  const species = data.species.find((s) => s.slug === data.mainSpecies);
  return species?.dates && species.feeder ? { ...species, dates: species.dates, feeder: species.feeder } : undefined;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTH_START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

export function formatMonthDay(value: MonthDay, style: "long" | "short" = "long"): string {
  const [month, day] = value.split("-").map(Number);
  return `${style === "long" ? MONTHS[month - 1] : MONTHS[month - 1].slice(0, 3)} ${day}`;
}

/** 1-based day of a 365-day year. */
export function dayOfYear(value: MonthDay): number {
  const [month, day] = value.split("-").map(Number);
  return MONTH_START[month - 1] + day;
}

// ─── Dates inside editorial copy ───────────────────────────────
//
// Copy never types a computed date: it writes a token and this module fills it
// in, so prose, tables, FAQ and JSON-LD cannot drift from the data.
//
//   {arrive}                     main species, 5-year median, "April 24"
//   {arrive.earliest}            earliest of the five years
//   {2023.arrive}                one year
//   {south.arrive}               an area of the state (data key `areas`)
//   {rufous-hummingbird.arrive}  another species in the state
//   {@kentucky.arrive}           another state's main species
//   {days south.arrive north.arrive}   days between two dates, "9"
//   {records} {south.records}    sample size, "92,235"
//   {share08}                    records per 1,000 bird records in August, "16"

const FIELDS = {
  first: "firstArrivals",
  arrive: "typicalArrival",
  peak: "peak",
  leaving: "departureUnderway",
  gone: "nearlyGone",
} as const;
type Field = keyof typeof FIELDS;

function lookup(data: StateMigration, expression: string): MonthDay | number {
  const fail = (why: string): never => { throw new Error(`migration token {${expression}} for ${data.state}: ${why}`); };
  const parts = expression.split(".");
  let scope: StateMigration = data;
  if (parts[0].startsWith("@")) scope = DATA[data.group as MigrationGroup][parts.shift()!.slice(1)] ?? fail("unknown state");
  let target: MigrationTiming & { byYear?: MigrationYear[] } | undefined = scope.species.find((s) => s.slug === scope.mainSpecies);
  const named = scope.species.find((s) => s.slug === parts[0]) ?? scope.areas?.find((a) => a.key === parts[0]);
  if (named) { target = named; parts.shift(); }
  if (!target) return fail("no species");
  const year = /^\d{4}$/.test(parts[0]) ? Number(parts.shift()) : null;
  const [field, stat = "median"] = parts;
  if (field === "records") return (year ? target.byYear?.find((y) => y.year === year)?.records : target.total) ?? fail("no records");
  const month = field.match(/^share(\d\d)$/);
  if (month) {
    const daily = (target as MigrationSpecies).daily ?? fail("no daily series");
    const start = MONTH_START[Number(month[1]) - 1];
    const days = daily.slice(start, MONTH_START[Number(month[1])] ?? 365);
    const perThousand = (days.reduce((a, b) => a + b, 0) / days.length) * 1000;
    return Number(perThousand.toFixed(perThousand < 10 ? 1 : 0));
  }
  if (field === "putOut" || field === "takeDown") return target.feeder?.[field] ?? fail("no feeder dates");
  if (!(field in FIELDS)) return fail(`unknown field ${field}`);
  const key = FIELDS[field as Field];
  if (year) return target.byYear?.find((y) => y.year === year)?.[key] ?? fail("no such year");
  return target.dates?.[key]?.[stat as keyof DateSpread] ?? fail("no such date");
}

export function migrationDate(data: StateMigration, expression: string): MonthDay {
  const value = lookup(data, expression);
  if (typeof value === "number") throw new Error(`{${expression}} is a count, not a date`);
  return value;
}

export function fillMigrationTokens(data: StateMigration, text: string): string {
  return text.replace(/\{([^}]+)\}/g, (_, expression: string) => {
    if (expression.startsWith("days ")) {
      const [from, to] = expression.slice(5).split(" ").map((e) => dayOfYear(migrationDate(data, e)));
      return String(Math.abs(to - from));
    }
    const value = lookup(data, expression);
    return typeof value === "number" ? value.toLocaleString("en-US") : formatMonthDay(value);
  });
}

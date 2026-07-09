/* ============================================================
 * RT Briscoe — Curated Unsplash Photo Library
 * All photos are free-to-use from Unsplash (unsplash.com)
 * ============================================================ */

import toyotaCarImage from "../assets/cars-parked-in-a-parking-lot-during-daytime-2026-03-25-09-40-58-utc.jpg";
import aboutTeamImage from "../assets/Nigeria's Most Trusted Industrial.jpg";
import ctaTeamImage from "../assets/Get World-Class Equipment & Service Today.jpg";
import aboutHeroImage from "../assets/businessmen-working-together-on-laptop-and-tablet-2026-01-09-08-20-35-utc.jpg";
import aboutStoryImage from "../assets/closeup-side-view-of-early-30-s-male-employee-at-a-2026-01-07-07-28-08-utc.jpg";

const U = (id, w = 1200, h = 700) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const IMG = {
  /* ── Hero / Corporate ──────────────────────────────── */
  heroCorporate: U("1486406146926-c627a92ad1ab", 1600, 900), // Lagos skyline / office towers
  heroIndustrial: U("1565793298595-6a879b1d9492", 1600, 900), // Factory workers, safety gear
  heroHandling: U("1586528116311-ad8dd3c8310d", 1600, 900), // Warehouse with high shelves
  heroTechnical: U("1504328345606-18bbc8c9d7d1", 1600, 900), // Industrial machinery
  heroMotors: toyotaCarImage, // Local Toyota image uploaded to project assets
  heroProperties: U("1560518883-ce09059eeffa", 1600, 900), // Modern building exterior

  /* ── About / People ───────────────────────────────── */
  aboutHero: aboutHeroImage, // Businessmen in suits — About page hero background
  aboutTeam: aboutTeamImage, // Local team image for About section
  aboutStory: aboutStoryImage, // Male employee closeup — Our Story section
  ctaTeam: ctaTeamImage, // Local team image for CTA section
  teamMeeting: U("1600880292203-757bb62b4baf", 800, 600), // Business team meeting
  officeTeam: U("1521737604893-d14cc237f11d", 800, 600), // Office workers collaborating
  executive: U("1560250097-0b93528c311a", 400, 500), // Executive portrait
  teamHandshake: U("1562564055-71e051d33c19", 800, 600), // Business handshake

  /* ── Material Handling ────────────────────────────── */
  forkliftWarehouse: U("1558618666-fcd25c85cd64", 800, 600), // Yellow forklift in warehouse
  warehouseRacks: U("1586528116311-ad8dd3c8310d", 800, 600), // Large warehouse racking
  palletTruck: U("1587293852719-e3f43f67c3b7", 800, 600), // Pallet truck close-up
  logistics: U("1519003722824-194d4455a60c", 800, 600), // Logistics/delivery

  /* ── Motors / Toyota ──────────────────────────────── */
  carShowroom: U("1563720223185-11003d516935", 800, 600), // Toyota Hilux
  suv: U("1519641471654-76ce0107ad1b", 800, 600), // Toyota Land Cruiser style SUV
  carRow: U("1503736334-44f2eac40a97", 800, 600), // Toyota model lineup
  workshop: U("1581092580497-de400765c5cd", 800, 600), // Car workshop/service

  /* ── Technical / ELGi ────────────────────────────── */
  compressor: U("1504328345606-18bbc8c9d7d1", 800, 600), // Industrial machinery
  techWorker: U("1581091226825-a6a2a5aee158", 800, 600), // Technician in hard hat
  pipes: U("1473986592855-32b239b40c75", 800, 600), // Industrial pipes/systems
  manufacturing: U("1565793298595-6a879b1d9492", 800, 600), // Factory floor

  /* ── Properties ──────────────────────────────────── */
  modernBuilding: U("1486406146926-c627a92ad1ab", 800, 600), // Glass office building
  apartments: U("1512917774080-9991f1c4c750", 800, 600), // Apartment complex
  interior: U("1497366216548-37526070297c", 800, 600), // Modern interior design
  construction: U("1504307651254-35680f356dfd", 800, 600), // Construction site

  /* ── Sustainability ───────────────────────────────── */
  sustainability: U("1497440001374-f26997328c1b", 800, 600), // Green/nature
  solar: U("1509391366360-2e959784a276", 800, 600), // Solar panels
  community: U("1559524611-f9695b3fb8bf", 800, 600), // Community gathering

  /* ── News / Blog ─────────────────────────────────── */
  newsPress: U("1504711434969-e33886168f5c", 800, 500), // Press conference
  newsProduct: U("1588345921523-c2dcdb7f1e43", 800, 500), // Product launch
  newsAward: U("1567427017947-545c5f8d16ad", 800, 500), // Award ceremony
  newsPartner: U("1561489396-888724a1543d", 800, 500), // Partnership signing
};

export default IMG;

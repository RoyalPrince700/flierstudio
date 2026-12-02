import buildWithAi from './build-with-ai/project'
import nigeriaIndependence from './nigeria-independence/project'
import emergence from './emergence/project'
import femtech from './femtech/project'
import finalyearng from './finalyearng/project'
import flierStudio from './flier-studio/project'
import flierStudioEditorial from './flier-studio-editorial/project'
import offerQuintet from './offer-quintet/project'
import orbitGadgets from './orbit-gadgets/project'
import oxygenfm from './oxygenfm/project'
import pillArcGallery from './pill-arc-gallery/project'
import countingFigures from './counting-figures/project'
import lumo from './lumo/project'
import royalPrince from './royal-prince/project'
import royalPrinceHub from './royal-prince-hub/project'
import sevenHills from './seven-hills/project'
import skylineTrio from './skyline-trio/project'
import smipay from './smipay/project'
import starter from './starter/project'

/**
 * Master list of design projects in the codebase.
 * To add a brand: create src/projects/<id>/project.js and import it here.
 *
 * Flier Studio identity ships in two formats:
 * - flier-studio → Portrait / Social (1080×1350)
 * - flier-studio-editorial → Landscape / Editorial (1600×1200)
 */
export const PROJECTS = [
  finalyearng,
  nigeriaIndependence,
  sevenHills,
  flierStudio,
  flierStudioEditorial,
  buildWithAi,
  royalPrinceHub,
  emergence,
  skylineTrio,
  pillArcGallery,
  offerQuintet,
  smipay,
  femtech,
  orbitGadgets,
  oxygenfm,
  royalPrince,
  countingFigures,
  lumo,
  starter,
]

export const PROJECT_MAP = Object.fromEntries(PROJECTS.map((project) => [project.id, project]))

/** @deprecated Not used for post-login entry. Users land on empty /studio; a board opens only after a template is selected (or restored open tabs). */
export const DEFAULT_PROJECT_ID = 'emergence'

export function getProject(id) {
  return PROJECT_MAP[id] || null
}

export function listProjects() {
  return PROJECTS.map(({ id, name, brand, description, color, flierCount }) => ({
    id,
    name,
    brand,
    description,
    color,
    flierCount,
  }))
}

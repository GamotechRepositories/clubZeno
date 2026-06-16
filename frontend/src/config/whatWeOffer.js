/** Home “What We Offer” — derived from services (single source of truth) */
import { SERVICE_ITEMS } from './servicesContent'

export const WHAT_WE_OFFER_ITEMS = SERVICE_ITEMS.map(
  ({ id, title, cardDescription, image, mobileOnlyCard, imagePosition, imageFitDesktop }) => ({
    id,
    title,
    description: cardDescription,
    image,
    ...(mobileOnlyCard && { mobileOnly: true }),
    ...(imagePosition && { imagePosition }),
    ...(imageFitDesktop && { imageFitDesktop }),
  }),
)

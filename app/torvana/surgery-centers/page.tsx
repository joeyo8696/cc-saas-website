import SpecialtyPage, { specialtyMetadata } from '../SpecialtyPage'
import { pain, surgery } from '../specialties'

export const metadata = specialtyMetadata(surgery)

export default function Page() {
  return <SpecialtyPage guide={surgery} other={pain} />
}

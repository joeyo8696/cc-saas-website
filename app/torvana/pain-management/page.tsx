import SpecialtyPage, { specialtyMetadata } from '../SpecialtyPage'
import { pain, surgery } from '../specialties'

export const metadata = specialtyMetadata(pain)

export default function Page() {
  return <SpecialtyPage guide={pain} other={surgery} />
}

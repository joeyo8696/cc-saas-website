import SpecialtyPage, { specialtyMetadata } from '../SpecialtyPage'
import { imaging, orthopedics } from '../specialties'

export const metadata = specialtyMetadata(orthopedics)

export default function Page() {
  return <SpecialtyPage guide={orthopedics} other={imaging} />
}

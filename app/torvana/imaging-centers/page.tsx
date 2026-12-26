import SpecialtyPage, { specialtyMetadata } from '../SpecialtyPage'
import { imaging, orthopedics } from '../specialties'

export const metadata = specialtyMetadata(imaging)

export default function Page() {
  return <SpecialtyPage guide={imaging} other={orthopedics} />
}

import AudiencePage, { audienceMetadata } from '../AudiencePage'
import { attorneys, managers } from '../audiences'

export const metadata = audienceMetadata(managers)

export default function Page() {
  return <AudiencePage guide={managers} other={attorneys} />
}

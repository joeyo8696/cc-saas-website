import AudiencePage, { audienceMetadata } from '../AudiencePage'
import { attorneys, managers } from '../audiences'

export const metadata = audienceMetadata(attorneys)

export default function Page() {
  return <AudiencePage guide={attorneys} other={managers} />
}

import Comparison, { comparisonMetadata } from '../Comparison'
import { leadDocket, lawmatics } from '../guides'

export const metadata = comparisonMetadata(leadDocket)

export default function Page() {
  return <Comparison guide={leadDocket} other={lawmatics} />
}

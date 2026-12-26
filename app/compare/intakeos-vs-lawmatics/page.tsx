import Comparison, { comparisonMetadata } from '../Comparison'
import { leadDocket, lawmatics } from '../guides'

export const metadata = comparisonMetadata(lawmatics)

export default function Page() {
  return <Comparison guide={lawmatics} other={leadDocket} />
}

import { ClipboardPaste, Truck, Radio } from 'lucide-react'

export const steps = [
  {
    id: 1,
    icon: <ClipboardPaste strokeWidth={1.6} />,
    title: 'Enter Tracking Number',
    description: 'Paste your tracking number from any courier confirmation email or shipping label into the search box above.',
  },
  {
    id: 2,
    icon: <Truck strokeWidth={1.6} />,
    title: 'Select Your Carrier',
    description: 'Choose your shipping carrier from our list of 3,200+ supported couriers. We\'ll instantly fetch the latest status.',
  },
  {
    id: 3,
    icon: <Radio strokeWidth={1.6} />,
    title: 'Get Real-Time Updates',
    description: 'See the full delivery timeline, current status, estimated delivery date, and location of your shipment.',
  },
]

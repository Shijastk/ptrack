// data/features.ts
import {
  HomeIcon,
  BellTabletIcon,
  TabletIcon,
  PhoneCallIcon,
  ClockIcon,
} from '@/components/ui/Icons'

export const features = [
  {
    id: 'all-carriers',
    icon: <HomeIcon />,
    title: 'All Carriers, One Dashboard',
    description: 'Stop juggling multiple courier websites. Track FedEx, UPS, DHL, USPS, Bluedart, Delhivery, and 3,200+ other carriers from a single clean interface.',
    featured: true,
  },
  {
    id: 'notifications',
    icon: <BellTabletIcon />,
    title: 'Push Notifications',
    description: 'Get instant alerts on your phone when your package ships, arrives at a hub, is out for delivery, or has been delivered.',
    featured: false,
  },
  {
    id: 'timeline',
    icon: <TabletIcon />,
    title: 'Full Delivery Timeline',
    description: 'See every checkpoint your parcel passed through — from origin pickup to final delivery — with dates, times, and locations.',
    featured: false,
  },
  {
    id: 'share',
    icon: <PhoneCallIcon />,
    title: 'Share Tracking Easily',
    description: 'Share a live tracking link with friends or family via WhatsApp, SMS, or email so they can follow your package too.',
    featured: false,
  },
  {
    id: 'multiple',
    icon: <ClockIcon />,
    title: 'Track Multiple Parcels',
    description: 'Add as many tracking numbers as you need. Manage all your orders — active shipments and delivered packages — in one organised list.',
    featured: false,
  },
]

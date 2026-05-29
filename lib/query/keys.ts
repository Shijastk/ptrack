export const queryKeys = {
  users: {
    profile: () => ['users', 'profile'] as const,
  },
  parcels: {
    all: () => ['parcels'] as const,
    list: (params: { page: number; limit: number }) =>
      ['parcels', 'list', params] as const,
    detail: (parcelId: string) => ['parcels', 'detail', parcelId] as const,
  },
}

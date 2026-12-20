export type ServiceListItem = {
  id: number
  name: string
  price: number
}

export type ServiceDetails = ServiceListItem & {
  content: string
}

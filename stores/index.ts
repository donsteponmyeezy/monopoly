import { createContext, useContext } from 'react'
import { LightboxStore } from './Lightbox.store'

export class RootStore {
  lightbox: LightboxStore
  constructor() {
    this.lightbox = new LightboxStore(this)
  }
}

const root = new RootStore()

export const StoreContext = createContext(root)

export const useStore = () => {
  const context = useContext(StoreContext)

  if (context === undefined) {
    throw new Error('RootStore context used outside of provider!')
  }

  return context
}

export default root

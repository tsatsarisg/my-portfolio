export type TabId = 'experience' | 'projects' | 'writing' | 'books' | 'contact'

/** Every tab is a home page section, with the same name and in the same order. */
export function mainTabs(hasPosts: boolean) {
  const tabs: { id: TabId; label: string }[] = [
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'writing', label: 'Writing' },
    { id: 'books', label: 'Books' },
    { id: 'contact', label: 'Contact' },
  ]
  return hasPosts ? tabs : tabs.filter(({ id }) => id !== 'writing')
}

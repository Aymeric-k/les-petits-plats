import { useState } from 'react'
import styles from './Filter.module.css'
import Image from 'next/image'

export default function Filter({
  title,
  tagsAvailable,
  active,
  ajouterTag,
  type,
  filterListe,
  retirerTag,
}) {
  const [toggleOpen, setToggleOpen] = useState(false)
  return (
    <div className={styles.filter}>
      <div className={styles.dropdownWrapper}>
        <div className={`${styles.dropdown} ${toggleOpen ? styles.open : ''}`}>
          <button className={styles.toggle} onClick={() => setToggleOpen(!toggleOpen)}>
            <span>{title}</span>
            <Image
              className={styles.chevron}
              src={'/icons/chevron.svg'}
              width={14}
              height={8}
              alt=''
            ></Image>
          </button>
          {toggleOpen && (
            <div className={styles.panel}>
              <ul className={styles.selectedList}>
                {filterListe[type].map((value, key) => (
                  <li className={styles.selectedItem} key={key}>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
              <ul className={styles.list}>
                {tagsAvailable.map((tag) => {
                  return (
                    <li key={tag}>
                      <button className={styles.item} onClick={() => ajouterTag(type, tag)}>
                        {tag}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
      <ul className={styles.tags}>
        {filterListe[type].map((value, key) => (
          <li className={styles.tag} key={key}>
            <span>{value}</span>
            <button
              className={styles.tagRemove}
              aria-label='Retirer le tag'
              onClick={() => retirerTag(type, value)}
            >
              <Image src={'/icons/close.svg'} height={12} width={12} alt=''></Image>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

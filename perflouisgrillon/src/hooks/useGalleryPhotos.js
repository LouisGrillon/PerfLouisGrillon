import { useEffect, useState } from 'react'
import { db } from '../Firebase'
import {
    collection,
    query,
    getDocs,
    orderBy
} from 'firebase/firestore'

function useGalleryPhotos() {
    const [docs, setDocs] = useState([])

    useEffect(() => {
        let active = true

        const loadPhotos = async () => {
            try {
                const q = query(
                    collection(db, 'images'),
                    orderBy('createdAt', 'desc')
                )

                const querySnapshot = await getDocs(q)

                const documents = querySnapshot.docs.map(
                    (doc) => ({
                        ...doc.data(),
                        id: doc.id
                    })
                )

                if (active) {
                    setDocs(documents)
                }
            } catch (error) {
                console.error(
                    'Erreur de chargement de la galerie :',
                    error
                )
            }
        }

        loadPhotos()

        return () => {
            active = false
        }
    }, [])

    return { docs }
}

export default useGalleryPhotos

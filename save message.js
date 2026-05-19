// Lire les messages sauvegardés
localStorage.getItem('messages')

// Sauvegarder les messages
localStorage.setItem('messages', JSON.stringify(messages))

// Effacer tous les messages
localStorage.removeItem('messages')
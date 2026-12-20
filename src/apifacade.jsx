const BASE_URL = 'https://api.ozeldemo.dk/api/'

const login = (email, password) => {
  return fetch(BASE_URL + 'auth/login', {method: 'POST',
    headers: {
      'Content-Type': 'application/json',}, body: JSON.stringify({ email, password }),})
    .then(res => {
      if (!res.ok) {
        throw new Error('Login failed')
      }

      return res.json()
    })
    .then(data => {localStorage.setItem('jwtToken', data.token)})
}

const getUserRoles = () => {
  const token = localStorage.getItem('jwtToken')
  if (token != null) {
    const payloadBase64 = token.split('.')[1]
    const decodedClaims = JSON.parse(window.atob(payloadBase64))
    const roles = decodedClaims.role
    return roles
  } else return "Rolle ikke fundet"
}

const hasUserAccess = (neededRole, loggedIn) => {
  const roles = getUserRoles().split(',')
  return loggedIn && roles.includes(neededRole)
}



const fetchData = () => {
  return fetch(BASE_URL + 'parcels', {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('jwtToken'),
    },
  }).then(res => {
    if (!res.ok) {
      throw new Error('Kunne ikke hente pakker')
    }

    return res.json()
  })
}

const createParcel = (senderName, recipientName, destinationAddress) => {
  return fetch(BASE_URL + 'parcels', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('jwtToken'),
    },
    body: JSON.stringify({
      senderName,
      recipientName,
      destinationAddress,
    }),
  }).then(res => {
    if (!res.ok) {
      return res.json().then(error => {
  throw new Error(error.message)
})
    }

    return res.json()
  })
}

const findParcel = (trackingNumber) => {
  return fetch(
    BASE_URL + 'parcels/tracking/' + (trackingNumber),
    {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('jwtToken'),
      },
    }
  ).then(res => {
    if (!res.ok) {
      return res.json().then(error => {
        throw new Error(error.message)
      })
    }

    return res.json()
  })
}

const updateStatus = (parcelId, status) => {
  return fetch(BASE_URL + 'parcels/' + parcelId + '/events', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('jwtToken'),
    },
    body: JSON.stringify({ status }),
  }).then(res => {
    if (!res.ok) {
      return res.json().then(error => {
        throw new Error(error.message)
      })
    }

    return res.json()
  })
}

const fetchHistory = (parcelId) => {
  return fetch(BASE_URL + 'parcels/' + parcelId + '/events', {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('jwtToken'),
    },
  }).then(res => {
    if (!res.ok) {
      return res.json().then(error => {
        throw new Error(error.message)
      })
    }

    return res.json()
  })
}
const deleteParcel = (parcelId) => {
  return fetch(BASE_URL + 'parcels/' + parcelId, {
    method: 'DELETE',
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('jwtToken'),
    },
  }).then(res => {
    if (!res.ok) {
      return res.json().then(error => {
        throw new Error(error.message)
      })
    }
  })
}

const register = (name, email, password) => {
  return fetch(BASE_URL + 'auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  }).then(res => {
    if (!res.ok) {
      return res.json().then(error => {
        throw new Error(error.message)
      })
    }

    return res.json()
  })
}

const loggedIn = () => {return localStorage.getItem('jwtToken') != null}

const logout = () => {localStorage.removeItem('jwtToken')}

const facade = {login, loggedIn, hasUserAccess, logout, fetchData, createParcel, findParcel, updateStatus, fetchHistory, deleteParcel, register}

export default facade
import type React from 'react'
import type { HttpError } from '../../models/HttpError'

type ErrorScreenProperty = {
  error: HttpError
}

const ErrorScreen: React.FC<ErrorScreenProperty> = ({ error }) => (
  <div className="flex flex-1 flex-row justify-center items-center">
    <img src="/tori_frustation.png" alt="error"/>
    <h1 className="text-2xl">{error.status} {error.message}</h1>
  </div>
)

export default ErrorScreen

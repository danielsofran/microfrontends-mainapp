import {BASE_URL} from "./api.ts";

export type ID = string

export abstract class BaseCRUDService<T> {
  protected baseUrl: string

  protected constructor(endpoint: string) {
    this.baseUrl = `${BASE_URL}${endpoint}`
  }

  protected get headers() {
    const authToken = localStorage.getItem('accessToken')
    return {
      'Content-Type': 'application/json',
      Authorization: authToken ? `Bearer ${authToken}` : '',
    }
  }

  protected async handleResponse(response: Response, expectResponse = true) {
    if(!response.ok) {
      try {
        const jsonRes = await response.json()
        console.error("Server error", jsonRes)
        return Promise.reject(jsonRes)
      }
      catch(e) {
        console.error("Cannot parse server response", e)
        return Promise.reject(e)
      }
    }
    if(!expectResponse)
      return Promise.resolve({message: 'Success'})
    return response.json()
  }

  async getAll(): Promise<T[]> {
    const response = await fetch(this.baseUrl, {
      headers: this.headers
    })
    return await this.handleResponse(response)
  }

  async get(id: ID): Promise<T> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      headers: this.headers
    })
    return await this.handleResponse(response)
  }

  async create(data: Omit<T, 'id'>): Promise<T> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(data)
    })
    return await this.handleResponse(response)
  }

  async patch(id: ID, data: Partial<T>): Promise<T> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PATCH',
      headers: this.headers,
      body: JSON.stringify(data)
    })
    return await this.handleResponse(response)
  }

  async delete(id: ID): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
      headers: this.headers
    })
    return await this.handleResponse(response)
  }
}
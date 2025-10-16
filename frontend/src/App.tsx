import { useState, useEffect } from 'react'
import { Trash2, Plus, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface Person {
  id: string
  name: string
  ssn: string
}

function App() {
  const [persons, setPersons] = useState<Person[]>([])
  const [name, setName] = useState('')
  const [ssn, setSsn] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  const fetchPersons = async () => {
    try {
      const response = await fetch(`${API_URL}/persons`)
      if (!response.ok) throw new Error('Failed to fetch persons')
      const data = await response.json()
      setPersons(data)
    } catch (err) {
      setError('Failed to load persons')
    }
  }

  useEffect(() => {
    fetchPersons()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    if (!name || !ssn) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/persons`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, ssn }),
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to add person')
      }
      
      const newPerson = await response.json()
      setPersons([...persons, newPerson])
      setName('')
      setSsn('')
      setSuccess('Person added successfully')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add person')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/persons/${id}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) throw new Error('Failed to delete person')
      
      setPersons(persons.filter(p => p.id !== id))
      setSuccess('Person deleted successfully')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Failed to delete person')
    }
  }

  const formatSSN = (ssn: string) => {
    const digits = ssn.replace(/\D/g, '')
    if (digits.length === 9) {
      return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`
    }
    return ssn
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">SSN Manager</h1>
          </div>
          <p className="text-slate-600">Securely store and manage social security numbers</p>
        </div>

        {error && (
          <Alert className="mb-6 bg-red-50 border-red-200">
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 bg-green-50 border-green-200">
            <AlertDescription className="text-green-800">{success}</AlertDescription>
          </Alert>
        )}

        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Person
            </CardTitle>
            <CardDescription>Enter the person name and social security number</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="ssn" className="block text-sm font-medium text-slate-700 mb-2">
                  Social Security Number
                </label>
                <Input
                  id="ssn"
                  type="text"
                  placeholder="XXX-XX-XXXX or XXXXXXXXX"
                  value={ssn}
                  onChange={(e) => setSsn(e.target.value)}
                  className="w-full"
                  maxLength={11}
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                <Plus className="w-4 h-4 mr-2" />
                {loading ? 'Adding...' : 'Add Person'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Stored Records</CardTitle>
            <CardDescription>
              {persons.length} {persons.length === 1 ? 'record' : 'records'} in the database
            </CardDescription>
          </CardHeader>
          <CardContent>
            {persons.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <Shield className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>No records yet. Add your first person above.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {persons.map((person) => (
                  <div
                    key={person.id}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-800">{person.name}</h3>
                      <p className="text-sm text-slate-600 font-mono">{formatSSN(person.ssn)}</p>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(person.id)}
                      className="ml-4"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-sm text-slate-500">
          <p>⚠️ This is a demo application. Data is stored in memory and will be lost on server restart.</p>
        </div>
      </div>
    </div>
  )
}

export default App

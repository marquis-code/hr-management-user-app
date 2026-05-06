import { ref } from 'vue'

export interface CsvColumn {
  key: string
  label: string
  required?: boolean
  type?: 'string' | 'number' | 'date' | 'email' | 'enum'
  enumValues?: string[]
  example?: string
}

export interface CsvValidationError {
  row: number
  column: string
  message: string
}

export const useCsvManager = () => {
  const parsedData = ref<Record<string, any>[]>([])
  const validationErrors = ref<CsvValidationError[]>([])
  const isValid = ref(false)
  const isParsing = ref(false)

  /**
   * Generate and download a CSV template based on column definitions
   */
  const downloadTemplate = (columns: CsvColumn[], filename: string) => {
    const headers = columns.map(c => c.label).join(',')
    const exampleRow = columns.map(c => {
      if (c.example) return c.example
      if (c.enumValues) return c.enumValues[0]
      if (c.type === 'date') return '2024-01-15'
      if (c.type === 'email') return 'example@company.com'
      if (c.type === 'number') return '0'
      return ''
    }).join(',')

    const csv = `${headers}\n${exampleRow}`
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${filename}_template.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  /**
   * Parse a CSV file into an array of objects
   */
  const parseFile = (file: File, columns: CsvColumn[]): Promise<Record<string, any>[]> => {
    isParsing.value = true
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string
          const lines = text.split(/\r?\n/).filter(line => line.trim())
          
          if (lines.length < 2) {
            reject(new Error('CSV file must have a header row and at least one data row'))
            return
          }

          const headers = parseCsvLine(lines[0])
          const rows: Record<string, any>[] = []

          for (let i = 1; i < lines.length; i++) {
            const values = parseCsvLine(lines[i])
            const row: Record<string, any> = {}
            
            columns.forEach((col, idx) => {
              const headerIdx = headers.findIndex(
                h => h.trim().toLowerCase() === col.label.trim().toLowerCase()
              )
              const value = headerIdx >= 0 ? values[headerIdx]?.trim() : ''
              row[col.key] = value
            })
            
            rows.push(row)
          }

          parsedData.value = rows
          isParsing.value = false
          resolve(rows)
        } catch (err) {
          isParsing.value = false
          reject(err)
        }
      }
      reader.onerror = () => {
        isParsing.value = false
        reject(new Error('Failed to read file'))
      }
      reader.readAsText(file)
    })
  }

  /**
   * Parse a single CSV line handling quoted values
   */
  const parseCsvLine = (line: string): string[] => {
    const result: string[] = []
    let current = ''
    let inQuotes = false

    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === ',' && !inQuotes) {
        result.push(current)
        current = ''
      } else {
        current += char
      }
    }
    result.push(current)
    return result
  }

  /**
   * Validate parsed data against column definitions
   */
  const validate = (data: Record<string, any>[], columns: CsvColumn[]): boolean => {
    const errors: CsvValidationError[] = []

    data.forEach((row, rowIndex) => {
      columns.forEach(col => {
        const value = row[col.key]

        // Required check
        if (col.required && (!value || value.toString().trim() === '')) {
          errors.push({
            row: rowIndex + 2, // +2 for header row and 1-indexing
            column: col.label,
            message: `${col.label} is required`
          })
          return
        }

        if (!value || value.toString().trim() === '') return

        // Type validation
        if (col.type === 'email' && value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          if (!emailRegex.test(value)) {
            errors.push({
              row: rowIndex + 2,
              column: col.label,
              message: `Invalid email format: ${value}`
            })
          }
        }

        if (col.type === 'number' && value) {
          if (isNaN(Number(value))) {
            errors.push({
              row: rowIndex + 2,
              column: col.label,
              message: `Must be a number: ${value}`
            })
          }
        }

        if (col.type === 'date' && value) {
          const d = new Date(value)
          if (isNaN(d.getTime())) {
            errors.push({
              row: rowIndex + 2,
              column: col.label,
              message: `Invalid date format: ${value}. Use YYYY-MM-DD`
            })
          }
        }

        if (col.type === 'enum' && value && col.enumValues) {
          if (!col.enumValues.includes(value)) {
            errors.push({
              row: rowIndex + 2,
              column: col.label,
              message: `Invalid value: "${value}". Must be one of: ${col.enumValues.join(', ')}`
            })
          }
        }
      })
    })

    validationErrors.value = errors
    isValid.value = errors.length === 0
    return errors.length === 0
  }

  /**
   * Export data to CSV and trigger download
   */
  const exportToCsv = (data: Record<string, any>[], columns: CsvColumn[], filename: string) => {
    if (!data.length) return

    const headers = columns.map(c => c.label).join(',')
    const rows = data.map(row => {
      return columns.map(col => {
        let val = row[col.key] ?? ''
        // Escape commas and quotes
        if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
          val = `"${val.replace(/"/g, '""')}"`
        }
        return val
      }).join(',')
    })

    const csv = [headers, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  /**
   * Reset state
   */
  const reset = () => {
    parsedData.value = []
    validationErrors.value = []
    isValid.value = false
    isParsing.value = false
  }

  return {
    parsedData,
    validationErrors,
    isValid,
    isParsing,
    downloadTemplate,
    parseFile,
    validate,
    exportToCsv,
    reset
  }
}

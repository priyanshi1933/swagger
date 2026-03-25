

let employees = [
  {id: 1, name: 'Priyanshi'},
  {id: 2, name: 'Nishtha'},
]

export function getEmployeesHandler(req, res) {
  res.status(200).json(employees)
}

export function addEmployeeHandler(req,  res ) {
  if (employees.find(employee => employee.id === req.body.id)) {
    res.status(409).json('Employee id must be unique')
  } else {
    employees.push(req.body)
    res.status(200).json(employees)
  }
}

export function deleteEmployeeHandler(req, res) {
  const index = employees.findIndex(employee => employee.id === +req?.params?.id)
  if (index >= 0) {
    employees.splice(index, 1)
    res.status(200).json(employees)
  } else {
    res.status(400).send()
  }
}

export function editEmployeeHandler(req, res) {
  const index = employees.findIndex(employee => employee.id == req.body.id)
  if (index >= 0) {
    employees.splice(index, 1, req.body)
    res.status(200).json(employees)
  } else {
    res.status(400).send()
  }
}
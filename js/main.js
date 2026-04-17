let altura = parseFloat(prompt('Sua altura'))
let peso = parseFloat(prompt('Seu peso'))

function calculateIMC(peso, altura) {
  const IMC = peso / (altura * altura)
  return IMC
}

function tableIMC(IMC) {
  let classification

  if (IMC <= 18.5) {
    classification = 'Abaixo do peso'
  } else if (IMC <= 24.9) {
    classification = 'Peso normal'
  } else if (IMC <= 29.9) {
    classification = 'Sobrepeso'
  } else if (IMC <= 34.9) {
    classification = 'Obesidade Grau I'
  } else if (IMC <= 39.9) {
    classification = 'Obesidade Grau II'
  } else {
    classification = 'Obesidade Grau III'
  }

  return classification
}

function isMeters(number) {
  if (number < 100) {
    return true
  }
  return false
}

function convertToMeters(number) {
  if (!isMeters(number)) {
    return number / 100
  }
  return number
}

if (Number.isNaN(altura) || Number.isNaN(peso) || altura <= 0 || peso <= 0) {
  alert('Por favor, insira valores válidos!')
} else {
  let IMC = calculateIMC(peso, convertToMeters(altura))

  alert(`Seu IMC é: ${IMC.toFixed(2)}\nNível de severidade: ${tableIMC(IMC)}`)
}

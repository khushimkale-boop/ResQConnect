
export async function analyzeEmergency(message) {
  const text = message.toLowerCase()

  let category = 'General Emergency'
  let urgency = 'Medium'
  let summary = 'A general emergency has been reported.'
  let recommended_action =
    'Move to a safe location and contact the appropriate emergency services.'

  if (
    text.includes('unconscious') ||
    text.includes('bleeding') ||
    text.includes('breathing') ||
    text.includes('chest pain')
  ) {
    category = 'Medical Emergency'
    urgency = 'Critical'
    summary = 'The message indicates a potentially serious medical emergency.'
    recommended_action =
      'Seek emergency medical assistance immediately.'
  } else if (
    text.includes('fire') ||
    text.includes('smoke') ||
    text.includes('burning')
  ) {
    category = 'Fire Emergency'
    urgency = 'Critical'
    summary = 'The message indicates a possible fire or smoke emergency.'
    recommended_action =
      'Move away from the fire, avoid smoke, and contact fire services.'
  } else if (
    text.includes('flood') ||
    text.includes('water rising') ||
    text.includes('heavy rain')
  ) {
    category = 'Flood Emergency'
    urgency = 'High'
    summary = 'The message indicates a possible flooding situation.'
    recommended_action =
      'Move to higher ground and stay away from floodwater.'
  } else if (
    text.includes('accident') ||
    text.includes('crash') ||
    text.includes('collision')
  ) {
    category = 'Accident'
    urgency = 'High'
    summary = 'The message indicates a possible accident.'
    recommended_action =
      'Stay at a safe distance and request emergency assistance.'
  }

  return {
    category,
    urgency,
    summary,
    recommended_action,
  }
}

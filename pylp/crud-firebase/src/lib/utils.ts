export const calculateAge = (birthDateInput: string | Date | any): number => {
  let birth: Date;
  
  if (typeof birthDateInput === 'string') {
    birth = new Date(birthDateInput);
  } else if (birthDateInput && typeof birthDateInput.toDate === 'function') {
    // Es un Timestamp de Firestore
    birth = birthDateInput.toDate();
  } else if (birthDateInput instanceof Date) {
    birth = birthDateInput;
  } else {
    return 0; // Edad inválida
  }

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
};

export const formatDate = (dateInput: string | Date | any): string => {
  let date: Date;
  
  if (typeof dateInput === 'string') {
    date = new Date(dateInput);
  } else if (dateInput && typeof dateInput.toDate === 'function') {
    // Es un Timestamp de Firestore
    date = dateInput.toDate();
  } else if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    return 'Fecha inválida';
  }

  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
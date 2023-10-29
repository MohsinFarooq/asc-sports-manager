export abstract class Utils {
  static getDate() {
    const now = new Date();
    return {
      date: now.getDate(),
      month: now.toLocaleString('default', { month: 'long' }),
      year: now.getFullYear(),
    };
  }

  static isFutureDate(inputDate: string) {
    const [date, month, year] = inputDate.split('-');
    return new Date(+year, +month - 1, +date) > new Date();
  }
}

export class Saisie {
  public static litChaine(msg = ""): string {
    let ch: string | null;
    do {
      ch = prompt(
        msg === "" ? "Veuillez saisir une chaîne quelconque : " : msg
      );
    } while (ch === null);
    return ch;
  }

  public static litEntier(msg = ""): number {
    let ch: string | null;
    do {
      ch = prompt(msg === "" ? "Veuillez saisir un entier : " : msg);
    } while (ch === null || !ch.match(/^([0-9]+)$/));
    return Number.parseInt(ch);
  }

  public static litReel(msg = ""): number {
    let ch: string | null;
    do {
      ch = prompt(msg === "" ? "Veuillez saisir un réel : " : msg);
    } while (
      ch === null ||
      !ch.match(/(^[0-9]*[.][0-9]$)|(^[0-9]*[.][0-9]+$)|(^[0-9]+$)/)
    );
    return Number.parseFloat(ch);
  }
}
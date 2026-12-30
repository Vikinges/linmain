/**
 * Addresses of LinArt Cut that the page shows. The same two stand in linartvoice/version.py of the program (SUPPORT_URL, REPO_URL).
 */

/** PayPal's own support page, a plain link: no script, no tracking, nothing about the visitor is attached. */
export const SUPPORT_URL = "https://www.paypal.com/donate/?hosted_button_id=ZP6RJAUQEQR9G"

/** The public repository. Empty = the page shows no link. */
export const REPO_URL: string = ""

/**
 * What the pages say about the licence. One switch for the story, /cut and the home page:
 *   "codeLater"         free program, the code is not shown yet: nothing on the page may refer to reading it
 *   "source-available"  the code may be read and corrections proposed, nobody may release it under a name of their own
 *   "gpl"               GPL-3.0 with additional terms
 * The licence text itself lives in the repository of the program; change both together.
 */
export type CutLicence = "codeLater" | "source-available" | "gpl"
export const CUT_LICENCE = "codeLater" as CutLicence

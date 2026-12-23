#!/usr/bin/env bash
# Checks the built PDF: exactly one page, and its text can be read in order by
# applicant tracking systems (name, email and every section heading present).
set -euo pipefail
pdf="$1"
pages=$(pdfinfo "$pdf" | awk '/^Pages:/{print $2}')
if [ "$pages" != "1" ]; then echo "::error::The CV has $pages pages; it must fit on one page. Shorten cv-source/cv_short.yml."; exit 1; fi
txt=$(pdftotext "$pdf" -)
for s in "Dalia Gutierrez Valencia" "alegut2000@hotmail.com" "EDUCATION" "EXPERIENCE" "RECOGNITIONS" "ADDITIONAL INFORMATION"; do
  grep -qF "$s" <<<"$txt" || { echo "::error::'$s' cannot be read from the PDF text."; exit 1; }
done
# headings must come out in the right order
order=$(grep -nE "^(EDUCATION|EXPERIENCE|RECOGNITIONS|ADDITIONAL INFORMATION)$" <<<"$txt" | cut -d: -f2 | tr '\n' ',')
[ "$order" = "EDUCATION,EXPERIENCE,RECOGNITIONS,ADDITIONAL INFORMATION," ] || { echo "::error::Section order in PDF text is $order"; exit 1; }
echo "CV check passed: 1 page, text readable in order."

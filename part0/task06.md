```mermaid
sequenceDiagram
    participant B as browser
    participant S as server

    Note right of B: User writes a note and clicks "Save"

    B->>S: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa - body: {"content": "abcd"}
    activate S
    S-->>B: 201 Created {"message": "note created"}
    deactivate S

    Note right of B: JavaScript adds the new note to the list

    Note right of B: UI updates without reloading the page
```
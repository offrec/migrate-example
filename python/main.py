from app.classify import classify
from app.review import review
from app.summarize import summarize
from app.text_utils import clean

TICKET = clean("""
  I was charged twice for my plan this month. Can you refund one of the charges?
""")

if __name__ == "__main__":
    print("label:", classify(TICKET))
    summary = summarize(TICKET)
    print("summary chars:", len(summary))
    print("review:", review(summary)[:80])

from trytond.wsgi import app
from trytond.pool import Pool
from trytond.transaction import Transaction
from werkzeug.wrappers import Response
import json

@app.route('/api/items',methods=['GET'])

var RESTFUL_HOST = "http://localhost:3000/";

var MovieViewModel = function (data) {
    this.name = ko.observable(data.name);
};

var MovieListViewModel = function () {
    var self = this;
    var restPath = "movies";
    var childView = "MovieViewModel";
    this.movies = ko.observableArray();
    $.getJSON(RESTFUL_HOST + restPath).done(function (items) {
        self.movies(jsonToArray(items, childView));
    });
    self.replaceIt = function () {
        $.getJSON(RESTFUL_HOST + restPath).done(function (items) {
            self.movies(jsonToArray(items, childView));
        });
    }
};

function jsonToArray(items, view) {
    var newItems = [];
    for (var i = 0; i < items.length; i++) {
        newItems.push(new window[view](items[i]));
    }
    return newItems;
}

$(function () {
    var viewModel = new MovieListViewModel();
    ko.applyBindings(viewModel);
    $(".btn").click(function () {
        viewModel.replaceIt();
    });
});